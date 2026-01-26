import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCourseCategoryDto } from './dto/create-course-category.dto';
import { UpdateCourseCategoryDto } from './dto/update-course-category.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class CourseCategoryService {
  constructor(private readonly prisma: PrismaService){}
  async create(payload: CreateCourseCategoryDto) {
    const checkDuplicate = await this.prisma.courseCategory.findUnique({where: {name: payload.name}})
    if(checkDuplicate) throw new ConflictException(`THIS COURSE CATEGORY NAME ALREADY EXISTS IN THE DATABASE!`)
    const courseCategory = await this.prisma.courseCategory.create({data: {...payload}})
    return {
      success: true,
      message: `SUCCESSFULLY CREATED A NEW COURSE CATEGORY!`,
      data: courseCategory
    };
  }

  async findAll() {
    const courseCategories = await this.prisma.courseCategory.findMany()
    return {
      success: true,
      message: `SUCCESSFULLY RETRIEVED COURSE CATEGORIES!`,
      data: courseCategories
    };
  }

  async findOne(id: string) {
    const courseCategory = await this.prisma.courseCategory.findUnique({where: {id}})
    if(!courseCategory) throw new NotFoundException(`THIS COURSE CATEGORY NOT FOUND IN THE DATABASE!`)
    return {
       success: true,
      message: `SUCCESSFULLY RETRIEVED THE COURSE CATEGORY!`,
      data: courseCategory
    };
  }

  async update(id: string, payload: UpdateCourseCategoryDto) {
      const courseCategory = await this.prisma.courseCategory.findUnique({where: {id}})
    if(!courseCategory) throw new NotFoundException(`THIS COURSE CATEGORY NOT FOUND IN THE DATABASE!`)
    return {
       success: true,
      message: `SUCCESSFULLY RETRIEVED THE COURSE CATEGORY!`,
      data: courseCategory
    };
  }

  async delete(id: string) {
       const courseCategory = await this.prisma.courseCategory.findUnique({where: {id}})
    if(!courseCategory) throw new NotFoundException(`THIS COURSE CATEGORY NOT FOUND IN THE DATABASE!`)
    return {
       success: true,
      message: `SUCCESSFULLY RETRIEVED THE COURSE CATEGORY!`,
      data: courseCategory
    };
  }
}
