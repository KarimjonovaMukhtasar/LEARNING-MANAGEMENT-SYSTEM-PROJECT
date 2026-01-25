import { Injectable } from '@nestjs/common';
import { CreateCourseCategoryDto } from './dto/create-course-category.dto';
import { UpdateCourseCategoryDto } from './dto/update-course-category.dto';

@Injectable()
export class CourseCategoryService {
  create(payload: CreateCourseCategoryDto) {
    return 'This action adds a new courseCategory';
  }

  findAll() {
    return `This action returns all courseCategory`;
  }

  findOne(id: string) {
    return `This action returns a #${id} courseCategory`;
  }

  update(id: string, payload: UpdateCourseCategoryDto) {
    return {
      data: payload
    }
  }

  delete(id: string) {
    return `This action removes a #${id} courseCategory`;
  }
}
