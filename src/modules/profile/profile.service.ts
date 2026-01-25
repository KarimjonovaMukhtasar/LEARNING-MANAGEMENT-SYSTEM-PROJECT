import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException
} from "@nestjs/common";
import { UpdateProfileDto } from "./dto/update-profile.dto";
import { PrismaService } from "src/prisma/prisma.service";
import { CloudinaryService } from "nestjs-cloudinary";
import * as bcrypt from "bcrypt";

@Injectable()
export class ProfileService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly cloudinary: CloudinaryService
  ) {}
  async profile(req: Request) {
    const payload = req["user"];
    if (!payload) {
      throw new UnauthorizedException(`NOT AUTHORIZED YET!`);
    }
    const user = await this.prismaService.users.findUnique({
      where: { id: payload.id }
    });
    if (!user) {
      throw new NotFoundException(`NOT FOUND SUCH A USER IN THE DATABASE!`);
    }
    return {
      success: true,
      data: {
        userId: user.id,
        fullName: user.fullName,
        image: user.image,
        phone: user.phone,
        status: user.role,
        updatedAt: user.updatedAt
      }
    };
  }
  async update(
    updateProfileDto: UpdateProfileDto,
    req: Request,
    image: Express.Multer.File
  ) {
    const payload = req["user"];
    if (!payload) {
      throw new UnauthorizedException(`NOT AUTHORIZED YET!`);
    }
    const user = await this.prismaService.users.findUnique({
      where: { id: payload.id }
    });
    if (!user) {
      throw new NotFoundException(`NOT FOUND SUCH A USER IN THE DATABASE!`);
    }
    if (updateProfileDto.phone) {
      const checkDuplicate = await this.prismaService.users.findUnique({
        where: { phone: updateProfileDto.phone }
      });
      if (checkDuplicate)
        throw new ConflictException(
          `THIS USER PHONE NUMBER HAS ALREADY BEEN ADDED TO THE DATABASE`
        );
    }
    if(updateProfileDto.password) {
      updateProfileDto.password = await bcrypt.hash(
        updateProfileDto.password,
        10
      );
    }
    if (image) {
      const { url } = await this.cloudinary.uploadFile(image);
      updateProfileDto.image = url;
    }
    const newUser = await this.prismaService.users.update({
      where: { id: user.id },
      data: { ...updateProfileDto }
    });
    return {
      success: true,
      message: "Profil muvaffaqiyatli yangilandi",
      data: {
        userId: newUser.id,
        fullName: newUser.fullName,
        image: newUser.image,
        phone: newUser.phone,
        status: newUser.role,
        updatedAt: newUser.updatedAt
      }
    };
  }
}