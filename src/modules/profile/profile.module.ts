import { Module } from '@nestjs/common';
import { ProfileService } from './profile.service'; 
import { ProfileController } from './profile.controller';
import { JwtModule } from '@nestjs/jwt';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [AuthModule, JwtModule],
  controllers: [ProfileController],
  providers: [ProfileService],
})
export class ProfileModule {}