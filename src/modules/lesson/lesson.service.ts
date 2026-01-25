import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateLessonDto } from './dto/create-lesson.dto';
import { UpdateLessonDto } from './dto/update-lesson.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { CloudinaryService } from 'nestjs-cloudinary';

@Injectable()
export class LessonService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cloudinary: CloudinaryService,
  ) {}
  async createLesson(
    unitId: string,
    video: Express.Multer.File,
    createLessonDto: CreateLessonDto,
  ) {
    const newLesson = await this.prisma.lesson.create({
      data: { unitId, ...createLessonDto },
    });
    const fileUrl = (
      await this.cloudinary.uploadFile(video, {
        resource_type: 'auto',
        folder: 'lessonVideos',
      })
    ).secure_url;
    createLessonDto.video = fileUrl;
    const newFile = await this.prisma.lesson.create({
      data: { unitId, ...createLessonDto },
    });
    return {
      success: true,
      message: `SUCCESSFULLY CREATED A NEW LESSON`,
      data: newLesson,
    };
  }

  async findAll() {
    const lessons = await this.prisma.lesson.findMany();
    return {
      success: true,
      message: `SUCCESSFULLY RETRIEVED ALL LESSONS`,
      data: lessons,
    };
  }

  async findOne(lessonId: string) {
    const lesson = await this.prisma.lesson.findUnique({
      where: { id: lessonId },
    });
    if (!lesson) {
      throw new NotFoundException(`NOT FOUND SUCH A LESSON ID!`);
    }
    return {
      success: true,
      message: `SUCCESSFULLY RETRIEVED A LESSON`,
      data: lesson,
    };
  }

  async lessonView(lessonId: string, req: Request) {
    const lesson = await this.prisma.lesson.findUnique({
      where: { id: lessonId },
    });
    if (!lesson) {
      throw new NotFoundException(`NOT FOUND SUCH A LESSON ID!`);
    }
    const userId = req['user'].id;
   const lessonView = await this.prisma.lessonView.create({
      data: { userId, lessonId, view: true },
    });
    return {
      success: true,
      message: `SUCCESSFULLY MADE LESSON VIEWED`,
      data: lessonView
    }
  }

  async findDetail(lessonId: string) {
    const lesson = await this.prisma.lesson.findUnique({
      where: { id: lessonId },
    });
    if (!lesson) {
      throw new NotFoundException(`NOT FOUND SUCH A LESSON ID!`);
    }
    return {
      success: true,
      message: `SUCCESSFULLY RETRIEVED A LESSON`,
      data: lesson,
    };
  }

  async update(
    lessonId: string,
    updateLessonDto: UpdateLessonDto,
    video: Express.Multer.File,
  ) {
    const lesson = await this.prisma.lesson.findUnique({
      where: { id: lessonId },
    });
    if (!lesson) {
      throw new NotFoundException(`NOT FOUND SUCH A LESSON ID!`);
    }
    if (updateLessonDto.name) {
      const checkTitle = await this.prisma.lesson.findFirst({
        where: { name: updateLessonDto.name },
      });
      if (checkTitle)
        throw new ConflictException(`THIS NAME HAS ALREADY BEEN CHOSEN!`);
    }
    if (video) {
      updateLessonDto.video = (await this.cloudinary.uploadFile(video)).url;
    }
    const updatedLesson = await this.prisma.lesson.update({
      where: { id: lessonId },
      data: { ...updateLessonDto },
    });
    return {
      success: true,
      message: 'LESSON UPDATED SUCCESSFULLY!',
      data: updatedLesson,
    };
  }

  async remove(lessonId: string) {
    const lesson = await this.prisma.lesson.findUnique({
      where: { id: lessonId },
    });
    if (!lesson) {
      throw new NotFoundException(`NOT FOUND SUCH A LESSON ID!`);
    }
    await this.prisma.lesson.delete({ where: { id: lessonId } });
    return {
      success: true,
      message: `SUCCESSFULLY DELETED A LESSON!`,
    };
  }
}
