import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  UseInterceptors,
  BadRequestException,
  UploadedFile,
  Put,
} from '@nestjs/common';
import { LessonService } from './lesson.service';
import { CreateLessonDto } from './dto/create-lesson.dto';
import { UpdateLessonDto } from './dto/update-lesson.dto';
import {
  ApiConsumes,
  ApiOperation,
  ApiParam,
  ApiSecurity,
} from '@nestjs/swagger';
import { AuthGuard } from 'src/common/guards/auth.guard';
import { RoleGuard } from 'src/common/guards/role.guard';
import { Roles } from 'src/common/decorators/role.enum';
import { UserRoles } from 'src/common/decorators/roles.decorator';
import { FileInterceptor } from '@nestjs/platform-express';
import multer from 'multer';

@Controller('lessons')
export class LessonController {
  constructor(private readonly lessonService: LessonService) {}
  // @ApiSecurity("cookie-auth-key")
  // @UseGuards(AuthGuard, RoleGuard)
  // @UserRoles(Roles.ADMIN, Roles.MENTOR)
  // @ApiOperation({ summary: "{ ADMIN, MENTOR }" })
  // @Get('all')
  // findAll() {
  //   return this.lessonService.findAll();
  // }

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
  @Get("detail/:lessonId")
  findDetail(@Param("lessonId") lessonId: string) {
    return this.lessonService.findDetail(lessonId);
  }

  @ApiSecurity("cookie-auth-key")
  @UseGuards(AuthGuard, RoleGuard)
  @UserRoles(Roles.ADMIN, Roles.MENTOR, Roles.STUDENT)
  @ApiOperation({ summary: "{ ADMIN, MENTOR, STUDENT }" })
  @ApiParam({
    name: 'lessonId',   
    type: String,   
    description: 'Lesson ID',
    required: true       
  })
  @Get("single/:lessonId")
  findOne(@Param("lessonId") lessonId: string) {
    return this.lessonService.findOne(lessonId);
  }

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
  @Put("view/:lessonId")
  lessonView(@Param("lessonId") lessonId: string, req: Request) {
    return this.lessonService.lessonView(lessonId, req);
  }

  @ApiSecurity('cookie-auth-key')
  @UseGuards(AuthGuard, RoleGuard)
  @UserRoles(Roles.ADMIN, Roles.MENTOR)
  @ApiOperation({ summary: '{ ADMIN, MENTOR }' })
  @ApiConsumes('multipart/form-data')
  @ApiParam({
    name: 'unitId',
    type: String,
    description: 'UNIT ID',
    required: true,
  })
  @Post(':create')
  @UseInterceptors(
    FileInterceptor('video', {
      storage: multer.memoryStorage(),
      fileFilter: (req, file, cb) => {
        const allowedMimeTypes = [
          'video/mp4',
          'video/x-matroska',
          'video/webm',
          'video/quicktime',
        ];
        if (!allowedMimeTypes.includes(file.mimetype)) {
          return cb(
            new BadRequestException(
              `Invalid file type (${file.mimetype}). Only video files are allowed!`,
            ),
            false,
          );
        }
        cb(null, true);
      },
      limits: { fileSize: 500 * 1024 * 1024 },
    }),
  )
  createLesson(
    @Param('unitId') unitId: string,
    @UploadedFile() video: Express.Multer.File,
    @Body() createLessonDto: CreateLessonDto,
  ) {
    return this.lessonService.createLesson(
      unitId,
      video,
      createLessonDto,
    );
  }

  @ApiSecurity("cookie-auth-key")
  @UseGuards(AuthGuard, RoleGuard)
  @UserRoles(Roles.ADMIN, Roles.MENTOR)
  @ApiOperation({ summary: "{ ADMIN, MENTOR }" })
  @ApiConsumes("multipart/form-data")
   @ApiParam({
    name: 'lessonId',   
    type: String,   
    description: 'LESSON ID',
    required: true       
  })
  @UseInterceptors(
    FileInterceptor("video", {
      storage: multer.memoryStorage(),
      fileFilter: (req, file, cb) => {
        if (!file.mimetype.match(/\/(mp4|webm|quicktime)$/)) {
          return cb(
            new BadRequestException("Only video files are allowed!"),
            false
          );
        }
        cb(null, true);
      },
      limits: { fileSize: 500 * 1024 * 1024 }
    })
  )
  @Patch(":lessonId")
  update(@Param("lessonId") lessonId: string, @Body() updateLessonDto: UpdateLessonDto, @UploadedFile() video: Express.Multer.File) {
    return this.lessonService.update(lessonId, updateLessonDto, video);
  }

  @ApiSecurity("cookie-auth-key")
  @UseGuards(AuthGuard, RoleGuard)
  @UserRoles(Roles.ADMIN, Roles.MENTOR)
  @ApiOperation({ summary: "{ ADMIN, MENTOR}" })
  @ApiParam({
    name: 'lessonId',   
    type: String,   
    description: 'Lesson ID',
    required: true       
  })
  @Delete(":lessonId")
  remove(@Param("lessonId") lessonId: string) {
    return this.lessonService.remove(lessonId);
  }
}
