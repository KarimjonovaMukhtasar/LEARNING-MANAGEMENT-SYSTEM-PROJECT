import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateUnitDto } from './dto/create-unit.dto';
import { UpdateUnitDto } from './dto/update-unit.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { FindUnitsQueryDto } from './dto/find-units-dto';

@Injectable()
export class UnitService {
  constructor(private readonly prisma: PrismaService) {}

  async findUnits(query: FindUnitsQueryDto) {
    const {
      courseId,
      offset = '0',
      limit = '8',
      include_lessons = true,
    } = query;
    const checkId = await this.prisma.course.findUnique({
      where: { id: courseId },
    });
    if (!checkId) throw new NotFoundException(`NOT FOUND SUCH A COURSE ID!`);
    const units = await this.prisma.unit.findMany({
      where: {
        courseId,
      },
      skip: Number(offset),
      take: Number(limit),
      include: {
        lessons: include_lessons,
      },
      orderBy: {
        createdAt: 'asc',
      },
    });
    return {
      success: true,
      message: `SUCCESSFULLY RETRIEVED ALL UNITS`,
      data: units,
    };
  }

  async findStudentsUnits(query: FindUnitsQueryDto, req: Request) {
    const userId = req['user'].id;
    const {
      courseId,
      offset = '0',
      limit = '8',
      include_lessons = true,
    } = query;
    const course = await this.prisma.course.findUnique({
      where: { id: courseId },
    });
    if (!course) {
      throw new NotFoundException('COURSE NOT FOUND');
    }
    const purchased = await this.prisma.purchasedCourse.findUnique({
      where: {
        courseId_userId: {
          courseId,
          userId,
        },
      },
    });

    if (!purchased) {
      throw new ForbiddenException('COURSE NOT PURCHASED');
    }
    const units = await this.prisma.unit.findMany({
      where: {
        courseId,
      },
      skip: Number(offset),
      take: Number(limit),
      include: {
        lessons: include_lessons,
      },
      orderBy: {
        createdAt: 'asc',
      },
    });
    return {
      success: true,
      message: `SUCCESSFULLY RETRIEVED UNITS BELONGED TO THE STUDENT!`,
      data: units,
    };
  }

  async findOneUnit(id: string, req: Request) {
    const checkId = await this.prisma.unit.findUnique({ where: { id } });
    if (!checkId) throw new NotFoundException(`NOT FOUND SUCH A UNIT ID!`);
    return {
      success: true,
      message: `SUCCESSFULLY RETRIEVED THE UNIT`,
      data: checkId
    }
  }

  async createUnit(payload: CreateUnitDto){
       const checkCourseId = await this.prisma.course.findUnique({
            where: { id: payload.courseId },
          });
          if (!checkCourseId)
            throw new NotFoundException(`NOT FOUND SUCH A COURSE ID!`);
        const newUnit = await this.prisma.unit.create({data: {...payload}})
        return {
          success: true,
          message: `SUCCESSFULLY CREATED A  NEW UNIT!`,
          data: newUnit
        }
  }

   async updateUnit(id: string, payload: UpdateUnitDto){
       const checkId = await this.prisma.unit.findUnique({
            where: { id },
          });
          if (!checkId)
            throw new NotFoundException(`NOT FOUND SUCH A UNIT ID!`);
          if(payload.courseId){
             const checkCourseId = await this.prisma.course.findUnique({
            where: { id: payload.courseId },
          });
          if (!checkCourseId)
            throw new NotFoundException(`NOT FOUND SUCH A COURSE ID!`);
          }
        const updatedUnit = await this.prisma.unit.update({where: {id} , data: {...payload}})
        return {
          success: true,
          message: `SUCCESSFULLY CREATED A  NEW UNIT!`,
          data: updatedUnit
        }
  }

   async deleteUnit(id: string){
       const checkId = await this.prisma.unit.findUnique({
            where: { id },
          });
          if (!checkId)
            throw new NotFoundException(`NOT FOUND SUCH A UNIT ID!`);
          await this.prisma.unit.delete({where:{id}})
          return {
            success: true,
            message: `SUCCESSFULLY DELETED THE UNIT`
          }
        }
}
