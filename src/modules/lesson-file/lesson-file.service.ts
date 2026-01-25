import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateLessonFileDto } from './dto/create-lesson-file.dto';
// import { UpdateLessonFileDto } from './dto/update-lesson-file.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { CloudinaryService } from 'nestjs-cloudinary';

@Injectable()
export class LessonFileService {
  constructor(private readonly prisma: PrismaService,
    private readonly cloudinary: CloudinaryService
  ){}
  async findLessonFiles(lessonId: string){
    const lesson = await this.prisma.lesson.findUnique({where: {id: lessonId}})
        if(!lesson){
          throw new NotFoundException(`NOT FOUND SUCH A LESSON ID!`)
        }
        const lessonFiles = await this.prisma.lessonFile.findMany({where: {lessonId}})
        return {
          success: true,
          message: `SUCCESSFULLY RETRIEVED LESSON FILES!`,
          data: lessonFiles
        }
  }

  async createLessonFile(lessonId: string, file_url: Express.Multer.File, createLessonFileDto: CreateLessonFileDto) {
      const checkLessonId = await this.prisma.lesson.findUnique({where: {id: lessonId}})
    if(!checkLessonId){
      throw new BadRequestException(`THIS LESSON ID NOT FOUND, CHECK THE SPELLING!`)
    }
    const fileUrl = (
        await this.cloudinary.uploadFile(file_url, {
          resource_type: "auto",
          folder: "lessonFiles"
        })
      ).secure_url;
      createLessonFileDto.file = fileUrl;
    const newLessonFile = await this.prisma.lessonFile.create({data: {lessonId, ...createLessonFileDto}})
    return {
      success: true,
      message: `SUCCESSFULLY ADDED A NEW LESSONFILE`,
      data: newLessonFile
    };
 }
    async remove(lessonFileId: string){
        const lessonFile = await this.prisma.lessonFile.findUnique({where: {id: lessonFileId}})
        if(!lessonFile){
          throw new NotFoundException(`NOT FOUND SUCH A LESSON FILE ID!`)
        }
        await this.prisma.lessonFile.delete({where: {id: lessonFileId}})
        return {
          success: true,
          message: `SUCCESSFULLY DELETED A LESSON FILE!`
        }

      } 
  
  }
