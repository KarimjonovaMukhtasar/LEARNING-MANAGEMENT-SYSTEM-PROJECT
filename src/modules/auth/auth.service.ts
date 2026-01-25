import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { CloudinaryService } from 'nestjs-cloudinary';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { SmsService } from 'src/common/sms-mailer/sms.service';
import * as otpGenerator from 'otp-generator';
import type { Response } from 'express';
import { RedisService } from 'src/common/redis/redis.service';
import { VerificationTypes } from 'src/common/types/verification.types.dto';
import { SendOtpDto } from './dto/send.otp.dto';
import { VerifyOtpDto } from './dto/verify.otp.dto';
import { ResetPasswordDto } from './dto/reset.password.dto';
import { EditPhoneDto } from './dto/edit.phone.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cloudinary: CloudinaryService,
    private readonly jwtService: JwtService,
    private readonly smsService: SmsService,
    private readonly redisService: RedisService,
  ) {}
  async register(registerDto: RegisterDto, image: Express.Multer.File) {
    try {
      const checkDuplicate = await this.prisma.users.findUnique({
        where: { phone: registerDto.phone },
      });
      if (checkDuplicate) {
        throw new ConflictException('THIS PHONE HAS ALREADY BEEN REGISTERED!');
      }
      if (registerDto.image) {
        var imageUrl = (await this.cloudinary.uploadFile(image)).url;
      }
      const hashedPassword = await bcrypt.hash(registerDto.password, 10);
      const newUser = await this.prisma.users.create({
        data: {
          ...registerDto,
          password: hashedPassword,
          image: imageUrl,
        },
      });
      const normalizedName = registerDto.fullName
        .toLowerCase()
        .replace(/\s+/g, '-');
      const deviceName = `${registerDto.deviceName}-${normalizedName}-${Date.now()}`;
      return {
        success: true,
        message: "Ro'yxatdan muvaffaqiyatli o'tdingiz!",
        data: {
          userId: newUser.id,
          fullName: newUser.fullName,
          role: newUser.role,
          createdAt: newUser.createdAt,
          deviceName,
        },
      };
    } catch (err) {
      console.log(err);
      throw err;
    }
  }

  async login(loginDto: LoginDto) {
    try {
      const checkUser = await this.prisma.users.findUnique({
        where: { phone: loginDto.phone },
      });
      if (!checkUser) {
        throw new NotFoundException('THIS STUDENT HAS NOT REGISTERED YET!');
      }
      const password = loginDto.password;
      const checkPassword = await bcrypt.compare(password!, checkUser.password);
      if (!checkPassword) {
        throw new BadRequestException('PASSWORD OR PHONE IS INCORRECT!');
      }
      await this.prisma.users.update({
        where: { phone: checkUser.phone },
        data: { status: true },
      });
      return {
        success: true,
        message: 'Muvaffaqiyatli kirildi',
        data: checkUser,
      };
    } catch (err) {
      console.log(err);
      throw err;
    }
  }

  async sendOtp(dto: SendOtpDto) {
    const checkDuplicate = await this.prisma.users.findUnique({
      where: { phone: dto.phone },
    });
    if (!checkDuplicate) {
      throw new NotFoundException('THIS PHONE HAS NOT BEEN REGISTERED YET!');
    }
    const otp = otpGenerator.generate(6, {
      digits: true,
      lowerCaseAlphabets: false,
      upperCaseAlphabets: false,
      specialChars: false,
    });
    const redisKey = `${dto.phone}`;
    await this.redisService.set(
      redisKey,
      JSON.stringify({
        type: dto.type,
        phone: dto.phone,
        otp,
        timestamp: Date.now(),
      }),
      300,
    );
    let message = '';
    if (dto.type === VerificationTypes.REGISTER) {
      message = `Fixoo platformasidan ro'yxatdan o'tish uchun tasdiqlash kodi: ${otp}. Kodni hech kimga bermang!`;
    } else if (dto.type === VerificationTypes.RESET_PASSWORD) {
      message = `Fixoo platformasida parolingizni tiklash uchun tasdiqlash kodi: ${otp}. Kodni hech kimga bermang!`;
    } else if (dto.type === VerificationTypes.EDIT_PHONE) {
      message = `Fixoo platformasida telefoningizni o'zgartirish uchun tasdiqlash kodi: ${otp}. Kodni hech kimga bermang!`;
    }

    await this.smsService.sendSMS(message, dto.phone);
    return {
      success: true,
      message: `SUCCESSFULLY SENT AN OTP TO THE PHONE NUMBER ${dto.phone}`,
    };
  }

  async resendOtp(payload: SendOtpDto) {
    const { phone } = payload;
    const user = await this.prisma.users.findUnique({ where: { phone } });
    if (!user) throw new BadRequestException(`THIS PHONE NOT FOUND!`);
    if (user.status === true)
      throw new BadRequestException(`THIS USER HAS ALREADY BEEN VERIFIED`);
    const otp = otpGenerator.generate(6, {
      digits: true,
      lowerCaseAlphabets: false,
      upperCaseAlphabets: false,
      specialChars: false,
    });
    const redisKey = `${payload.phone}`;
    await this.redisService.del(redisKey);
    await this.redisService.set(
      redisKey,
      JSON.stringify({
        type: payload.type,
        phone: payload.phone,
        otp,
        timestamp: Date.now(),
      }),
      300,
    );
    await this.smsService.sendSMS(`Tasdiqlash kodi: ${otp}`, payload.phone);
    return {
      success: true,
      message: `SUCCESSFULLY SENT THE NEW OTP TO THE PHONE: ${payload.phone}!`,
    };
  }

  async verify(dto: VerifyOtpDto, res: Response) {
    const { phone, otp } = dto;
    if (dto.type !== VerificationTypes.REGISTER) {
      throw new BadRequestException('INVALID OTP TYPE');
    }
    const redisKey = `${phone}`;
    const checkOtp = await this.redisService.get(redisKey);
    if (!checkOtp) {
      return {
        success: false,
        message: `THIS OTP DOES NOT EXIST OR IS EXPIRED, RETRY WITH SEND OTP AGAIN`,
      };
    }
    const parsed = JSON.parse(checkOtp);
    if (parsed.type !== dto.type) {
      throw new BadRequestException('OTP TYPE MISMATCH');
    }
    if (parsed.otp !== otp) {
      return {
        success: false,
        message: 'INVALID OTP!',
      };
    }
    const newUser = await this.prisma.users.findUnique({ where: { phone } });
    if (!newUser) throw new BadRequestException(`THIS PHONE NOT FOUND!`);
    const user = await this.prisma.users.update({
      where: { id: newUser.id },
      data: { ...newUser, status: true },
    });
    await this.redisService.del(redisKey);
    const accessToken = await this.jwtService.signAsync(
      { id: user.id, role: user.role, phone: user.phone },
      {
        secret: process.env.JWT_ACCESS_SECRET,
        expiresIn: '7d',
      },
    );
    const refreshToken = await this.jwtService.signAsync(
      { id: user.id, role: user.role, phone: user.phone },
      {
        secret: process.env.JWT_REFRESH_SECRET,
        expiresIn: '30d',
      },
    );
    res.cookie('access_token', accessToken, {
      httpOnly: true,
      sameSite: 'strict',
    });
    res.cookie('refresh_token', refreshToken, {
      httpOnly: true,
      sameSite: 'strict',
    });
    return {
      success: true,
      message: `SUCCESSFULLY VERIFIED THE OTP!`,
      tokens: {
        accessToken,
        refreshToken,
      },
    };
  }

  async refresh(req: Request, res: Response) {
    const refresh_token = req['cookies'].refresh_token;
    if (!refresh_token) {
      throw new UnauthorizedException('YOU HAVE NOT BEEN AUTHORIZED YET!');
    }
    let payload: any;
    try {
      payload = await this.jwtService.verifyAsync(refresh_token, {
        secret: process.env.JWT_REFRESH_SECRET,
      });
    } catch (error) {
      throw new UnauthorizedException('REFRESH TOKEN IS INVALID OR EXPIRED');
    }
    const user = await this.prisma.users.findUnique({
      where: { id: payload.id },
    });

    if (!user) {
      throw new NotFoundException('THIS USER CANNOT BE FOUND!');
    }
    const accessToken = await this.jwtService.signAsync(
      { id: user.id, role: user.role, phone: user.phone },
      {
        secret: process.env.JWT_ACCESS_SECRET,
        expiresIn: '7d',
      },
    );

    const refreshToken = await this.jwtService.signAsync(
      { id: user.id, role: user.role, phone: user.phone },
      {
        secret: process.env.JWT_REFRESH_SECRET,
        expiresIn: '30d',
      },
    );

    res.cookie('access_token', accessToken, {
      httpOnly: true,
      sameSite: 'strict',
    });

    res.cookie('refresh_token', refreshToken, {
      httpOnly: true,
      sameSite: 'strict',
    });

    return {
      success: true,
      message: 'SUCCESSFULLY REFRESHED THE TOKENS!',
      tokens: { accessToken, refreshToken },
    };
  }

  async logout(req: Request, res: Response) {
    const refresh_token = req['cookies'].refresh_token;
    if (!refresh_token) {
      throw new UnauthorizedException('YOU HAVE NOT BEEN AUTHORIZED YET!');
    }
    let payload: any;
    try {
      payload = await this.jwtService.verifyAsync(refresh_token, {
        secret: process.env.JWT_REFRESH_SECRET,
      });
    } catch (error) {
      throw new UnauthorizedException('REFRESH TOKEN IS INVALID OR EXPIRED');
    }
    const user = await this.prisma.users.findUnique({
      where: { id: payload.id },
    });
    if (!user) {
      throw new NotFoundException('THIS USER CANNOT BE FOUND!');
    }
    await this.prisma.users.update({
      where: { id: user.id },
      data: { status: false },
    });
    res.clearCookie('access_token', {
      httpOnly: true,
      sameSite: 'strict',
    });
    res.clearCookie('refresh_token', {
      httpOnly: true,
      sameSite: 'strict',
    });
    return {
      success: true,
      message: `SUCCESSFULLY LOGGED OUT!`,
    };
  }

  async resetPassword(payload: ResetPasswordDto) {
    const { phone, otp, type } = payload;
    const redisKey = phone;
    const redisData = await this.redisService.get(redisKey);
    if (!redisData) {
      return {
        success: false,
        message: 'OTP EXPIRED OR NOT FOUND',
      };
    }
    const parsed = JSON.parse(redisData);
    if (parsed.type !== type) {
      throw new BadRequestException('OTP TYPE MISMATCH');
    }
    if (parsed.otp !== otp) {
      return {
        success: false,
        message: 'INVALID OTP!',
      };
    }
    await this.redisService.del(redisKey);
    const password = await bcrypt.hash(payload.password, 10);
    const user = await this.prisma.users.update({
      where: { phone: payload.phone },
      data: { password },
    });
    return {
      success: true,
      message: `SUCCESSFULLY UPDATED THE PASSWORD!`,
    };
  }

  async editPhone(payload: EditPhoneDto, req: Request) {
    const { phone, otp, type } = payload;
    const redisKey = phone;
    const redisData = await this.redisService.get(redisKey);
    if (!redisData) {
      return {
        success: false,
        message: 'OTP EXPIRED OR NOT FOUND',
      };
    }
    const parsed = JSON.parse(redisData);
    if (parsed.type !== type) {
      throw new BadRequestException('OTP TYPE MISMATCH');
    }
    if (parsed.otp !== otp) {
      return {
        success: false,
        message: 'INVALID OTP!',
      };
    }
    await this.redisService.del(redisKey);
    const { id } = req['user'].id;
    const user = await this.prisma.users.update({
      where: { id },
      data: { phone: payload.phone },
    });
    return {
      success: true,
      message: `SUCCESSFULLY UPDATED THE PHONE NUMBER!`,
    };
  }
}
