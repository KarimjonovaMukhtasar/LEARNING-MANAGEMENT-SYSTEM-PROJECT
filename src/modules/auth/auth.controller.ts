import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import {
  ApiConsumes,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiSecurity
} from "@nestjs/swagger"

import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { RefreshTokenDto } from './dto/refresh.token.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @ApiOperation({ summary: "{ ADMIN, USER, MENTOR, ASSISTANT }" })
  @Post('login')
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @ApiOperation({ summary: "{ USER }" })
  @Post('register')
  register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

   @ApiOperation({ summary: "{ ADMIN, USER, MENTOR, ASSISTANT }" })
   @ApiSecurity("cookie-auth-key")
   @Post('refresh-token')
   refreshToken(@Body() refreshTokenDto: RefreshTokenDto){
      return this.authService.refreshToken(refreshTokenDto)
   }

}
