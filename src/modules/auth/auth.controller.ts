import {
  Controller,
  Post,
  Body,
  UseInterceptors,
  BadRequestException,
  UploadedFile,
  Res,
  UseGuards,
  Req,
} from '@nestjs/common';
import {
  ApiConsumes,
  ApiOperation,
  ApiSecurity,
} from "@nestjs/swagger"

import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import multer from 'multer';
import { AuthGuard } from 'src/common/guards/auth.guard';
import type { Request as ExpressRequest , Response} from "express";
import { SendOtpDto } from './dto/send.otp.dto';
import { VerifyOtpDto } from './dto/verify.otp.dto';
import { ResetPasswordDto } from './dto/reset.password.dto';
import { EditPhoneDto } from './dto/edit.phone.dto';
import { RoleGuard } from 'src/common/guards/role.guard';

@Controller('auth')
export class AuthController {
 constructor(private readonly authService: AuthService) {}

  @ApiOperation({ summary: "{ STUDENT, ADMIN, MENTOR }" })
  @Post('login')
  login(@Body() loginDto: LoginDto){
    return this.authService.login(loginDto)
  }

  @ApiOperation({ summary: "{ STUDENT }" })
  @ApiConsumes("multipart/form-data")
  @Post("register")
  @UseInterceptors(FileInterceptor("image", {
    storage: multer.memoryStorage(),
     fileFilter: (req, file, cb) => {
    if (!file.mimetype.match(/\/(jpg|jpeg|png)$/)) {
      return cb(new BadRequestException('Only image files are allowed!'), false);
    }
    cb(null, true);
  },
  limits: { fileSize: 5 * 1024 * 1024 }, 
  }))
  register(@UploadedFile() image: Express.Multer.File, @Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto, image);
  }
  
  @ApiOperation({ summary: "{ STUDENT }" })
  @Post('verification/send-otp')
  sendOtp(@Body() dto: SendOtpDto) {
    return this.authService.sendOtp(dto);
  }

  @ApiOperation({summary: "{ STUDENT }"})
  @Post('resendOtp')
  resendOtp(@Body() payload: SendOtpDto){
    return this.authService.resendOtp(payload)
  }

   @ApiOperation({ summary: "{ STUDENT }" }) 
   @Post('verification/verify-otp')
   verify(@Body() dto: VerifyOtpDto, @Res({passthrough: true}) res: Response) {
    return this.authService.verify(dto, res);
  }

  @ApiOperation({ summary: " { STUDENT, ADMIN, MENTOR }" })
  @ApiSecurity('cookie-auth-key')
  @UseGuards(AuthGuard)
  @Post('refresh')
  refresh(@Req() req: Request, @Res({passthrough:true}) res: Response){
    return this.authService.refresh(req, res)
  }

  @ApiOperation({ summary: " { STUDENT, ADMIN, MENTOR }" })
  @ApiSecurity('cookie-auth-key')
  @UseGuards(AuthGuard)
  @Post('logout')
  logout(@Req() req: Request, @Res({passthrough:true}) res: Response){
    return this.authService.logout(req, res)
  }

  @ApiOperation({ summary: " { STUDENT, ADMIN, MENTOR }" })
  @ApiSecurity('cookie-auth-key')
  @UseGuards(AuthGuard)
  @Post('reset-password')
  resetPassword(@Body() payload: ResetPasswordDto, @Req() req: Request, @Res({passthrough:true}) res: Response){
    return this.authService.resetPassword(payload)
  }

   @ApiOperation({ summary: " { STUDENT, ADMIN, MENTOR }" })
  @ApiSecurity('cookie-auth-key')
  @UseGuards(AuthGuard)
  @Post('edit-phone')
  editPhone(@Body() payload: EditPhoneDto, @Req() req: Request){
    return this.authService.editPhone(payload, req)
}}
