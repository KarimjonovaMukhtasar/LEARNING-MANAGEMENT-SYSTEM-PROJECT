import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
  UploadedFiles,
  BadRequestException,
  UseInterceptors,
  Req,
} from '@nestjs/common';
import { CourseService } from './course.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import {
  ApiConsumes,
  ApiOperation,
  ApiParam,
  ApiSecurity,
} from '@nestjs/swagger';
import { FindCoursesQueryDto } from './dto/all-courses-search-dto';
import { AuthGuard } from 'src/common/guards/auth.guard';
import { RoleGuard } from 'src/common/guards/role.guard';
import { Roles } from 'src/common/decorators/role.enum';
import { UserRoles } from 'src/common/decorators/roles.decorator';
import { FullCoursesQueryDto } from './dto/full-courses-query-dto';
import { findByIdAllDto } from './dto/find-by-Id-all-dto';
import { FindAssignedCoursesDto } from './dto/find-assigned-courses-dto';
import { AssignAssistantDto } from './dto/assign-assistant-dto';
import multer from 'multer';
import {
  FileFieldsInterceptor,
} from '@nestjs/platform-express';
import { UpdateMentorDto } from './dto/update-mentor.dto';

@Controller('courses')
export class CourseController {
  constructor(private readonly courseService: CourseService) {}

  @Get()
  @ApiOperation({ summary: 'Find courses' })
  async findCourses(@Query() query: FindCoursesQueryDto) {
    return this.courseService.findCourses(query);
  }

  @Get('single/:id')
  @ApiOperation({ summary: 'Find one Course via ID' })
  @ApiParam({
    name: 'courseId',
    type: String,
    description: 'Course ID',
    required: true,
  })
  async findOne(@Param(':id') id: string) {
    return this.courseService.findOne(id);
  }

  @ApiSecurity('cookie-auth-key')
  @UseGuards(AuthGuard, RoleGuard)
  @UserRoles(Roles.ADMIN, Roles.MENTOR, Roles.ASSISTANT)
  @ApiOperation({ summary: '{ ADMIN, MENTOR, ASSISTANT}' })
  @ApiParam({
    name: 'courseId',
    type: String,
    description: 'Course ID',
    required: true,
  })
  @Get('single-full/:id')
  findById(@Param(':id') id: string) {
    return this.courseService.findById(id);
  }

  @ApiSecurity('cookie-auth-key')
  @UseGuards(AuthGuard, RoleGuard)
  @UserRoles(Roles.ADMIN)
  @ApiOperation({ summary: '{ ADMIN }' })
  @Get('all')
  findFull(@Query() query: FullCoursesQueryDto) {
    return this.courseService.findFull(query);
  }

  @ApiSecurity('cookie-auth-key')
  @UseGuards(AuthGuard, RoleGuard)
  @UserRoles(Roles.ADMIN, Roles.MENTOR)
  @ApiOperation({ summary: '{ ADMIN , MENTOR }' })
  @Get('my')
  findMyCourses(@Query() query: FullCoursesQueryDto) {
    return this.courseService.findMyCourses(query);
  }

  @ApiSecurity('cookie-auth-key')
  @UseGuards(AuthGuard, RoleGuard)
  @UserRoles(Roles.ADMIN)
  @ApiOperation({ summary: '{ ADMIN }' })
  @Get('mentor/:id')
  findByIdAll(@Query() query: findByIdAllDto) {
    return this.courseService.findByIdAll(query);
  }

  @ApiSecurity('cookie-auth-key')
  @UseGuards(AuthGuard, RoleGuard)
  @UserRoles(Roles.ASSISTANT)
  @ApiOperation({ summary: '{ ASSISTANT }' })
  @Get('my/assigned')
  findAssigned(@Query() query: FullCoursesQueryDto, @Req() req: Request) {
    return this.courseService.findAssigned(query, req);
  }

  @ApiSecurity('cookie-auth-key')
  @UseGuards(AuthGuard, RoleGuard)
  @UserRoles(Roles.ADMIN, Roles.MENTOR)
  @ApiOperation({ summary: '{ ADMIN , MENTOR }' })
  @Get(':courseId/assistants')
  findAssignedCourses(@Query() query: FindAssignedCoursesDto) {
    return this.courseService.findAssignedCourses(query);
  }

  @ApiSecurity('cookie-auth-key')
  @UseGuards(AuthGuard, RoleGuard)
  @UserRoles(Roles.ADMIN, Roles.MENTOR)
  @ApiOperation({ summary: '{ ADMIN , MENTOR }' })
  @Post('assign-assistant')
  assignAssistant(@Body() payload: AssignAssistantDto) {
    return this.courseService.assignAssistant(payload);
  }

  @ApiSecurity('cookie-auth-key')
  @UseGuards(AuthGuard, RoleGuard)
  @UserRoles(Roles.ADMIN, Roles.MENTOR)
  @ApiOperation({ summary: '{ ADMIN , MENTOR }' })
  @Post('unassign-assistant')
  unAssignAssistant(@Body() payload: AssignAssistantDto) {
    return this.courseService.unAssignAssistant(payload);
  }

  @ApiSecurity('cookie-auth-key')
  @UseGuards(AuthGuard, RoleGuard)
  @UserRoles(Roles.ADMIN, Roles.MENTOR)
  @ApiOperation({ summary: '{ ADMIN , MENTOR }' })
  @Post('create')
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'introVideo', maxCount: 1 },
        { name: 'banner', maxCount: 1 },
      ],
      {
        storage: multer.memoryStorage(),
        fileFilter: (req, file, cb) => {
          const allowed = [
            'video/mp4',
            'video/webm',
            'video/quicktime',
            'image/jpeg',
            'image/png',
            'image/jpg',
          ];
          if (!allowed.includes(file.mimetype)) {
            return cb(
              new BadRequestException(
                'ONLY VIDEO AND IMAGE FILES ARE ALLOWED!',
              ),
              false,
            );
          }
          cb(null, true);
        },
        limits: { fileSize: 500 * 1024 * 1024 },
      },
    ),
  )
  createCourse(
    @Body() payload: CreateCourseDto,
    @Req() req: Request, 
    @UploadedFiles()
    files: {
      introVideo?: Express.Multer.File[];
      banner?: Express.Multer.File[];
    },
  ) {
    const introVideo = files.introVideo?.[0];
    const banner = files.banner?.[0];
    return this.courseService.createCourse(payload, req, introVideo, banner);
  }

  @ApiSecurity('cookie-auth-key')
  @UseGuards(AuthGuard, RoleGuard)
  @UserRoles(Roles.ADMIN, Roles.MENTOR)
  @ApiOperation({ summary: '{ ADMIN, MENTOR }' })
  @ApiParam({
    name: 'id',
    type: String,
    description: 'COURSE ID',
    required: true,
  })
  @Patch('courses/:id')
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'introVideo', maxCount: 1 },
        { name: 'banner', maxCount: 1 },
      ],
      {
        storage: multer.memoryStorage(),
        fileFilter: (req, file, cb) => {
          const allowed = [
            'video/mp4',
            'video/webm',
            'video/quicktime',
            'image/jpeg',
            'image/png',
            'image/jpg',
          ];
          if (!allowed.includes(file.mimetype)) {
            return cb(
              new BadRequestException(
                'ONLY VIDEO AND IMAGE FILES ARE ALLOWED!',
              ),
              false,
            );
          }
          cb(null, true);
        },
        limits: { fileSize: 500 * 1024 * 1024 },
      },
    ),
  )
  update(
    @Param('id') id: string,
    @Body() payload: UpdateCourseDto,
    @UploadedFiles()
    files: {
      introVideo?: Express.Multer.File[];
      banner?: Express.Multer.File[];
    },
  ) {
    const introVideo = files.introVideo?.[0];
    const banner = files.banner?.[0];
    return this.courseService.update(id, payload, introVideo, banner);
  }

  @ApiSecurity('cookie-auth-key')
  @UseGuards(AuthGuard, RoleGuard)
  @UserRoles(Roles.ADMIN, Roles.MENTOR)
  @ApiOperation({ summary: '{ ADMIN  }' })
  @ApiParam({
    name: 'id',
    type: String,
    description: 'COURSE ID',
    required: true,
  })
  @Post('publish/:id')
  publishCourse(@Param('id') id: string) {
    return this.courseService.publishCourse(id);
  }

  @ApiSecurity('cookie-auth-key')
  @UseGuards(AuthGuard, RoleGuard)
  @UserRoles(Roles.ADMIN, Roles.MENTOR)
  @ApiOperation({ summary: '{ ADMIN  }' })
  @ApiParam({
    name: 'id',
    type: String,
    description: 'COURSE ID',
    required: true,
  })
  @Post('unpublish/:id')
  unpublishCourse(@Param('id') id: string) {
    return this.courseService.unpublishCourse(id);
  }

  @ApiSecurity('cookie-auth-key')
  @UseGuards(AuthGuard, RoleGuard)
  @UserRoles(Roles.ADMIN)
  @ApiOperation({ summary: '{ ADMIN  }' })
  @Patch('update-mentor')
  updateMentor(@Body() payload: UpdateMentorDto) {
    return this.courseService.updateMentor(payload);
  }

  @ApiSecurity('cookie-auth-key')
  @UseGuards(AuthGuard, RoleGuard)
  @UserRoles(Roles.ADMIN, Roles.MENTOR)
  @ApiOperation({ summary: '{ ADMIN, MENTOR  }' })
   @ApiParam({
    name: 'id',
    type: String,
    description: 'COURSE ID',
    required: true,
  })
  @Delete('delete/:id')
  remove(@Param('id') id: string) {
    return this.courseService.remove(id);
  }
}
