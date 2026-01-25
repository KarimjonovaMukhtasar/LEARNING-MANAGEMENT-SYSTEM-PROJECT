import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, UseInterceptors, BadRequestException, UploadedFile } from '@nestjs/common';
import { LessonFileService } from './lesson-file.service';
import { CreateLessonFileDto } from './dto/create-lesson-file.dto';
// import { UpdateLessonFileDto } from './dto/update-lesson-file.dto';
import { ApiConsumes, ApiOperation, ApiParam, ApiSecurity } from '@nestjs/swagger';
import { AuthGuard } from 'src/common/guards/auth.guard';
import { RoleGuard } from 'src/common/guards/role.guard';
import { FileInterceptor } from '@nestjs/platform-express';
import multer from 'multer';
import { UserRoles } from 'src/common/decorators/roles.decorator';
import { Roles } from 'src/common/decorators/role.enum';

@Controller('lesson-files')
export class LessonFileController {
  constructor(private readonly lessonFileService: LessonFileService) {}
  @ApiSecurity("cookie-auth-key")
  @UseGuards(AuthGuard, RoleGuard)
  @UserRoles(Roles.ADMIN, Roles.MENTOR)
  @ApiOperation({ summary: "{ ADMIN, MENTOR }" })
  @ApiParam({
    name: 'lessonId',   
    type: String,   
    description: 'Lesson ID',
    required: true       
  })
  @Get("lesson/:lessonId")
  findLessonFiles(@Param("lessonId") lessonId: string) {
    return this.lessonFileService.findLessonFiles(lessonId);
  }



  @ApiSecurity("cookie-auth-key")
  @UseGuards(AuthGuard, RoleGuard)
  @UserRoles(Roles.ADMIN, Roles.MENTOR)
  @ApiOperation({ summary: "{ ADMIN }" })
  @ApiConsumes("multipart/form-data")
  @ApiParam({
    name: 'lessonId',   
    type: String,   
    description: 'Lesson ID',
    required: true       
  })
  @Post(':lessonFiles')
 @UseInterceptors(
  FileInterceptor("file_url", {
    storage: multer.memoryStorage(),
    fileFilter: (req, file, cb) => {
      const allowedMimeTypes = [
       'application/pdf',
        'application/msword', 
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      ];
      if (!allowedMimeTypes.includes(file.mimetype)) {
        return cb(
          new BadRequestException(
            `Invalid file type (${file.mimetype}). Only document files are allowed!`,
          ),
          false,
        );
      }
      cb(null, true);
    },
    limits: { fileSize: 500 * 1024 * 1024 },
  }),
)
  createLessonFile(
    @Param('lessonId') lessonId: string,
    @UploadedFile() file_url: Express.Multer.File,
    @Body() createLessonFileDto: CreateLessonFileDto
  ) {
    return this.lessonFileService.createLessonFile(lessonId, file_url, createLessonFileDto);
  } 
  
  @ApiSecurity("cookie-auth-key")
  @UseGuards(AuthGuard, RoleGuard)
  @UserRoles(Roles.ADMIN, Roles.MENTOR)
  @ApiOperation({ summary: "{ ADMIN, MENTOR}" })
  @ApiParam({
    name: 'lessonFileId',   
    type: String,   
    description: 'LessonFile ID',
    required: true       
  })
  @Delete(":lessonFileId")
  remove(@Param("lessonId") lessonFileId: string) {
    return this.lessonFileService.remove(lessonFileId);
  }
}
