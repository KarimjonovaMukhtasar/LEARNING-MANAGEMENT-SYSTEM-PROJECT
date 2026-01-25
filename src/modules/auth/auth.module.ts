import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { SmsService } from 'src/common/sms-mailer/sms.service';
import { RedisService } from 'src/common/redis/redis.service';

@Module({
   imports: [JwtModule],
  controllers: [AuthController],
  providers: [AuthService, SmsService, RedisService],
})
export class AuthModule {}
