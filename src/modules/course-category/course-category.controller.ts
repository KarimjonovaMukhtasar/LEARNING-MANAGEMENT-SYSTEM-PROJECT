import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Req,
  Put,
} from '@nestjs/common';
import { CourseCategoryService } from './course-category.service';
import { CreateCourseCategoryDto } from './dto/create-course-category.dto';
import { UpdateCourseCategoryDto } from './dto/update-course-category.dto';
import { AuthGuard } from 'src/common/guards/auth.guard';
import { RoleGuard } from 'src/common/guards/role.guard';
import { UserRoles } from 'src/common/decorators/roles.decorator';
import { Roles } from 'src/common/decorators/role.enum';
import { ApiOperation, ApiParam, ApiSecurity } from '@nestjs/swagger';

@Controller('course-category')
export class CourseCategoryController {
  constructor(private readonly courseCategoryService: CourseCategoryService) {}

  @ApiSecurity('cookie-auth-key')
  @UseGuards(AuthGuard, RoleGuard)
  @UserRoles(Roles.ADMIN)
  @ApiOperation({ summary: '{ADMIN}' })
  @Get('all')
  findAll() {
    return this.courseCategoryService.findAll();
  }

  @ApiSecurity('cookie-auth-key')
  @UseGuards(AuthGuard, RoleGuard)
  @UserRoles(Roles.ADMIN)
  @ApiOperation({ summary: '{ADMIN}' })
  @ApiParam({
    name: 'id',
    type: String,
    description: 'COURSE CATEGORY ID',
    required: true,
  })
  @Get('single/:id')
  findOne(@Param() id: string) {
    return this.courseCategoryService.findOne(id);
  }

  @ApiSecurity('cookie-auth-key')
  @UseGuards(AuthGuard, RoleGuard)
  @UserRoles(Roles.ADMIN)
  @ApiOperation({ summary: '{ADMIN}' })
  @Post()
  create(@Body() payload: CreateCourseCategoryDto) {
    return this.courseCategoryService.create(payload);
  }

  @ApiSecurity('cookie-auth-key')
  @UseGuards(AuthGuard, RoleGuard)
  @UserRoles(Roles.ADMIN)
  @ApiOperation({ summary: '{ADMIN}' })
  @ApiParam({
    name: 'id',
    type: String,
    description: 'COURSE CATEGORY ID',
    required: true,
  })
  @Put(':id')
  update(@Param('id') id: string, @Body() payload: UpdateCourseCategoryDto) {
    return this.courseCategoryService.update(id, payload);
  }

  @ApiSecurity('cookie-auth-key')
  @UseGuards(AuthGuard, RoleGuard)
  @UserRoles(Roles.ADMIN)
  @ApiOperation({ summary: '{ ADMIN }' })
  @ApiParam({
    name: 'id',
    type: String,
    description: 'COURSE CATEGORY ID',
    required: true,
  })
  @Delete(':id')
  delete(@Param() id: string) {
    return this.courseCategoryService.delete(id);
  }
}
