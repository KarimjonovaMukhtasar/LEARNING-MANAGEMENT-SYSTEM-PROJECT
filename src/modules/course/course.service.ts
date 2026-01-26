import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { FindCoursesQueryDto } from './dto/all-courses-search-dto';
import { FullCoursesQueryDto } from './dto/full-courses-query-dto';
import { findByIdAllDto } from './dto/find-by-Id-all-dto';
import { FindAssignedCoursesDto } from './dto/find-assigned-courses-dto';
import { AssignAssistantDto } from './dto/assign-assistant-dto';
import { CloudinaryService } from 'nestjs-cloudinary';
import { UpdateMentorDto } from './dto/update-mentor.dto';

@Injectable()
export class CourseService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cloudinary: CloudinaryService,
  ) {}

  async findCourses(query: FindCoursesQueryDto) {
    const {
      offset = '0',
      limit = '8',
      search,
      level,
      category_id,
      mentor_id,
      price_min,
      price_max,
    } = query;

    const where: any = {};

    if (search) {
      where.title = { contains: search, mode: 'insensitive' };
    }

    if (level) where.level = level;
    if (category_id) where.category_id = category_id;
    if (mentor_id) where.mentor_id = mentor_id;

    if (price_min || price_max) {
      where.price = {
        ...(price_min && { gte: Number(price_min) }),
        ...(price_max && { lte: Number(price_max) }),
      };
    }
    where.published = true;
    const courses = await this.prisma.course.findMany({
      where,
      skip: Number(offset),
      take: Number(limit),
    });
    return {
      success: true,
      message: `SUCCESSFULLY RETRIEVED ALL COURSES`,
      data: courses,
    };
  }

  async findOne(id: string) {
    const course = await this.prisma.course.findUnique({
      where: { id, published: true },
    });
    if (!course) throw new NotFoundException(`NOT FOUND SUCH A COURSE ID!`);
    return {
      success: true,
      message: `SUCCESSFULLY RETRIEVED A COURSE BY ID!`,
      data: course,
    };
  }

  async findById(id: string) {
    const course = await this.prisma.course.findUnique({
      where: { id, published: true },
    });
    if (!course) throw new NotFoundException(`NOT FOUND SUCH A COURSE ID!`);
    return {
      success: true,
      message: `SUCCESSFULLY RETRIEVED A COURSE BY ID!`,
      data: course,
    };
  }

  async findFull(query: FullCoursesQueryDto) {
    const {
      offset = '0',
      limit = '8',
      search,
      level,
      category_id,
      mentor_id,
      price_min,
      price_max,
      published,
    } = query;

    const where: any = {};

    if (search) {
      where.title = { contains: search, mode: 'insensitive' };
    }

    if (level) where.level = level;
    if (category_id) where.category_id = category_id;
    if (mentor_id) where.mentor_id = mentor_id;
    if (published) where.published = published;

    if (price_min || price_max) {
      where.price = {
        ...(price_min && { gte: Number(price_min) }),
        ...(price_max && { lte: Number(price_max) }),
      };
    }
    const courses = await this.prisma.course.findMany({
      where,
      skip: Number(offset),
      take: Number(limit),
    });
    return {
      success: true,
      message: `SUCCESSFULLY RETRIEVED ALL COURSES`,
      data: courses,
    };
  }

  async findMyCourses(query: FullCoursesQueryDto) {
    const {
      offset = '0',
      limit = '8',
      search,
      level,
      category_id,
      mentor_id,
      price_min,
      price_max,
      published,
    } = query;

    const where: any = {};

    if (search) {
      where.title = { contains: search, mode: 'insensitive' };
    }

    if (level) where.level = level;
    if (category_id) where.category_id = category_id;
    if (mentor_id) where.mentor_id = mentor_id;
    if (published) where.published = published;

    if (price_min || price_max) {
      where.price = {
        ...(price_min && { gte: Number(price_min) }),
        ...(price_max && { lte: Number(price_max) }),
      };
    }
    const courses = await this.prisma.course.findMany({
      where,
      skip: Number(offset),
      take: Number(limit),
    });
    return {
      success: true,
      message: `SUCCESSFULLY RETRIEVED ALL COURSES`,
      data: courses,
    };
  }

  async findByIdAll(query: findByIdAllDto) {
    const {
      id,
      offset = '0',
      limit = '8',
      search,
      level,
      category_id,
      mentor_id,
      price_min,
      price_max,
      published,
    } = query;

    const checkCourseId = await this.prisma.course.findUnique({
      where: { id },
    });
    if (!checkCourseId)
      throw new NotFoundException(
        `NOT FOUND SUCH A COURSE ID! CHECK SPELLING!`,
      );
    const where: any = {};
    if (search) {
      where.title = { contains: search, mode: 'insensitive' };
    }

    if (level) where.level = level;
    if (category_id) where.category_id = category_id;
    if (mentor_id) where.mentor_id = mentor_id;
    if (published) where.published = published;

    if (price_min || price_max) {
      where.price = {
        ...(price_min && { gte: Number(price_min) }),
        ...(price_max && { lte: Number(price_max) }),
      };
    }
    const courses = await this.prisma.course.findMany({
      where,
      skip: Number(offset),
      take: Number(limit),
    });
    return {
      success: true,
      message: `SUCCESSFULLY RETRIEVED ALL COURSES`,
      data: courses,
    };
  }

  async findAssigned(query: FullCoursesQueryDto, req: Request) {
    const userId = req['user'].id;
    const { offset = '0', limit = '8' } = query;
    const assignedCourses = await this.prisma.assignedCourse.findMany({
      where: { userId },
      skip: Number(offset),
      take: Number(limit),
    });
    return {
      success: true,
      message: `SUCCESSFULLY RETRIEVED ALL ASSIGNED COURSES`,
      data: assignedCourses,
    };
  }

  async findAssignedCourses(query: FindAssignedCoursesDto) {
    const checkCourseId = await this.prisma.course.findUnique({
      where: { id: query.courseId },
    });
    if (!checkCourseId)
      throw new NotFoundException(`NOT FOUND SUCH A COURSE ID!`);
    const { offset = '0', limit = '8', courseId } = query;
    const assignedCourses = await this.prisma.assignedCourse.findMany({
      where: { courseId },
      skip: Number(offset),
      take: Number(limit),
    });
    return {
      success: true,
      message: `SUCCESSFULLY RETRIEVED ALL ASSIGNED COURSES`,
      data: assignedCourses,
    };
  }

  async assignAssistant(payload: AssignAssistantDto) {
    const { assistantId, courseId } = payload;
    const user = await this.prisma.users.findUnique({
      where: { id: assistantId },
      select: { id: true },
    });
    if (!user) throw new NotFoundException('Assistant not found');
    const course = await this.prisma.course.findUnique({
      where: { id: courseId },
      select: { id: true },
    });
    if (!course) throw new NotFoundException('Course not found');
    const exists = await this.prisma.assignedCourse.findUnique({
      where: {
        courseId_userId: {
          courseId,
          userId: assistantId,
        },
      },
    });
    if (exists) throw new ConflictException('Already assigned');
    const assignedCourse = this.prisma.assignedCourse.create({
      data: {
        userId: assistantId,
        courseId,
      },
    });
    await this.prisma.users.update({
      where: { id: assistantId },
      data: { role: 'ASSISTANT' },
    });
    return {
      success: true,
      message: `SUCCESSFULLY ASSIGNED A COURSE TO THE ASSISTANT`,
      data: assignedCourse,
    };
  }

  async unAssignAssistant(payload: AssignAssistantDto) {
    const { assistantId, courseId } = payload;
    const user = await this.prisma.users.findUnique({
      where: { id: assistantId },
      select: { id: true },
    });
    if (!user) throw new NotFoundException('Assistant not found');
    const course = await this.prisma.course.findUnique({
      where: { id: courseId },
      select: { id: true },
    });
    if (!course) throw new NotFoundException('Course not found');
    const exists = await this.prisma.assignedCourse.findUnique({
      where: {
        courseId_userId: {
          courseId,
          userId: assistantId,
        },
      },
    });
    if (!exists) throw new ConflictException('Already UNASSIGNED!');
    await this.prisma.users.update({
      where: { id: assistantId },
      data: { role: 'STUDENT' },
    });
    await this.prisma.assignedCourse.delete({
      where: {
        courseId_userId: {
          userId: assistantId,
          courseId,
        },
      },
    });
    return {
      success: true,
      message: `SUCCESSFULLY UNASSIGNED A COURSE FROM THE ASSISTANT`,
    };
  }

  async createCourse(
    payload: CreateCourseDto,
    req: Request,
    banner?: Express.Multer.File,
    introVideo?: Express.Multer.File,
  ) {
    const mentorId = req['user'].id;
    const checkCategoryId = await this.prisma.courseCategory.findUnique({
      where: { id: payload.categoryId },
    });
    if (!checkCategoryId)
      throw new NotFoundException(`NOT FOUND SUCH A COURSE CATEGORY ID!`);
    const checkDuplicate = await this.prisma.course.findUnique({
      where: { name: payload.name },
    });
    if (checkDuplicate)
      throw new BadRequestException(
        `This Course Name already exists in the database!`,
      );
    if (banner) payload.banner = (await this.cloudinary.uploadFile(banner)).url;
    if (introVideo)
      payload.introVideo = (await this.cloudinary.uploadFile(introVideo)).url;
    const newCourse = await this.prisma.course.create({
      data: { ...payload, mentorId },
    });
    return {
      success: true,
      message: `SUCCESSFULLY CREATED A NEW COURSE`,
      data: newCourse,
    };
  }

  async update(
    id: string,
    payload: UpdateCourseDto,
    introVideo?: Express.Multer.File,
    banner?: Express.Multer.File,
  ) {
    const checkId = await this.prisma.course.findUnique({ where: { id } });
    if (!checkId) throw new NotFoundException(`THIS COURSE ID NOT FOUND!`);
    if (payload.categoryId) {
      const checkCategoryId = await this.prisma.courseCategory.findUnique({
        where: { id: payload.categoryId },
      });
      if (!checkCategoryId)
        throw new NotFoundException(`NOT FOUND SUCH A COURSE CATEGORY ID!`);
    }
    if (payload.name) {
      const checkDuplicate = await this.prisma.course.findUnique({
        where: { name: payload.name },
      });
      if (checkDuplicate)
        throw new BadRequestException(
          `This Course Name already exists in the database!`,
        );
    }
    if (banner) payload.banner = (await this.cloudinary.uploadFile(banner)).url;
    if (introVideo)
      payload.introVideo = (await this.cloudinary.uploadFile(introVideo)).url;
    const updatedCourse = await this.prisma.course.update({
      where: { id },
      data: { ...payload },
    });
    return {
      success: true,
      message: `SUCCESSFULLY CREATED A NEW COURSE`,
      data: updatedCourse,
    };
  }

  async publishCourse(id: string) {
    const checkId = await this.prisma.course.findUnique({ where: { id } });
    if (!checkId) throw new NotFoundException(`THIS COURSE ID NOT FOUND!`);
    const updatedCourse = await this.prisma.course.update({
      where: { id },
      data: { published: true },
    });
    return {
      success: true,
      message: `SUCCESSFULLY PUBLISHED A COURSE!`,
      data: updatedCourse,
    };
  }

  async unpublishCourse(id: string) {
    const checkId = await this.prisma.course.findUnique({ where: { id } });
    if (!checkId) throw new NotFoundException(`THIS COURSE ID NOT FOUND!`);
    const updatedCourse = await this.prisma.course.update({
      where: { id },
      data: { published: false },
    });
    return {
      success: true,
      message: `SUCCESSFULLY UNPUBLISHED A COURSE!`,
      data: updatedCourse,
    };
  }

  async updateMentor(payload: UpdateMentorDto) {
    const { userId, courseId } = payload;
    const user = await this.prisma.users.findUnique({
      where: { id: userId },
      select: { id: true },
    });
    if (!user) throw new NotFoundException('USER ID not found');
    const course = await this.prisma.course.findUnique({
      where: { id: courseId },
      select: { id: true },
    });
    if (!course) throw new NotFoundException('Course not found');
    const exists = await this.prisma.course.findUnique({
      where: { id: courseId, mentorId: userId },
    });
    if (exists)
      throw new BadRequestException(
        `THIS USER HAS ALREADY BEEN ASSIGNED AS A MENTOR TO THIS COURSE!`,
      );
    const updateMentor = await this.prisma.course.update({
      where: { id: courseId },
      data: { mentorId: userId },
    });
    return {
      success: true,
      message: `SUCCESSFULLY UPDATED A MENTOR!`,
      data: updateMentor,
    };
  }

  async remove(id: string) {
    const checkId = await this.prisma.course.findUnique({ where: { id } });
    if (!checkId) throw new NotFoundException(`THIS COURSE ID NOT FOUND!`);
   await this.prisma.course.delete({where: {id}})
   return {
      success: true,
      message: `SUCCESSFULLY DELETED THE COURSE ID ${id}`
   }
  }
}
