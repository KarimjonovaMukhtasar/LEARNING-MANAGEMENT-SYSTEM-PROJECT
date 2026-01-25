import { Controller, Get, Post, Body, Patch, Param, UseGuards, Req, Put, UseInterceptors, BadRequestException } from '@nestjs/common';
import { ProfileService } from './profile.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { AuthGuard } from 'src/common/guards/auth.guard';
import { ApiConsumes, ApiOperation } from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import multer from 'multer';
import { UploadedFile } from "@nestjs/common";
import { RoleGuard } from 'src/common/guards/role.guard';
import { UserRoles } from 'src/common/decorators/roles.decorator';
import { UpdateLastActivityDto } from './dto/update-last-activity.dto';
import { Roles } from 'src/common/decorators/role.enum';
import { MentorProfileDto } from './dto/mentor-profile.dto';

@Controller('my')
export class ProfileController {
  constructor(private readonly profileService: ProfileService
  ) {}

  @UseGuards(AuthGuard)
  @ApiOperation({ summary: "{ STUDENT, ADMIN, MENTOR }" })
  @Get('profile')
  profile( @Req() req: Request){
    return this.profileService.profile(req)
  }

  @UseGuards(AuthGuard)
  @ApiOperation({ summary: "{ STUDENT , ADMIN, MENTOR }" })
  @ApiConsumes("multipart/form-data")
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
  @Patch('profile')
  update(@Body() updateProfileDto: UpdateProfileDto, @Req() req: Request, @UploadedFile() image: Express.Multer.File) {
    return this.profileService.update(updateProfileDto, req, image);
  }

  @UseGuards(AuthGuard)
  @ApiOperation({ summary: "{ STUDENT}" })
  @Get('profile/last-activity')
  getLastActivity(@Req() req: Request){
    return this.profileService.getLastActivity(req)
  }

  @UseGuards(AuthGuard)
  @ApiOperation({ summary: "{ STUDENT }" })
  @Put('profile/last-activity')
  updateLastActivity(@Body() updateLastActivityDto: UpdateLastActivityDto, @Req() req: Request){
    return this.profileService.updateLastActivity(updateLastActivityDto, req)
  }

  @UseGuards(AuthGuard, RoleGuard)
  @UserRoles(Roles.ADMIN, Roles.MENTOR)
  @ApiOperation({ summary: "{ ADMIN, MENTOR }" })
  @Patch('mentor-profile')
  mentorProfile(@Body() dto: MentorProfileDto, @Req() req: Request){
    return this.profileService.mentorProfile(dto, req)
  }


}