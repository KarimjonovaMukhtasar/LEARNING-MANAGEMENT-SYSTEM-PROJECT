import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
// import { FileUploadModule } from "./common/file-upload/file.upload.module";
import { CloudinaryModule } from "nestjs-cloudinary";
import { ConfigService } from "@nestjs/config";
import { ConfigModule } from "@nestjs/config";
import { PrismaModule } from "./prisma/prisma.module";
import { AuthModule } from './modules/auth/auth.module';
import { ProfileModule } from "./modules/profile/profile.module";
// import { UsersModule } from './modules/users/users.module';
import { CourseCategoryModule } from './modules/course-category/course-category.module';
import { CourseModule } from './modules/course/course.module';
// import { AssignedCourseModule } from './assigned-course/assigned-course.module';
// import { PurchasedCourseModule } from './purchased-course/purchased-course.module';
// import { RatingModule } from './rating/rating.module';
import { UnitModule } from "./modules/unit/unit.module";
import { LessonModule } from "./modules/lesson/lesson.module"; 
import { LessonFileModule } from "./modules/lesson-file/lesson-file.module"; 
// import { HomeworkModule } from './homework/homework.module';
// import { HomeworkSubmissionModule } from './homework-submission/homework-submission.module';
// import { ExamModule } from './exam/exam.module';
// import { ExamResultModule } from './exam-result/exam-result.module';
// import { QuestionModule } from './question/question.module';
// import { QuestionAnswerModule } from './question-answer/question-answer.module';


@Module({
  imports: [
    PrismaModule,
    ConfigModule.forRoot({ isGlobal: true }),
    CloudinaryModule.forRootAsync({
      isGlobal: true,
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        cloud_name: configService.get("CLOUD_NAME"),
        api_key: configService.get("API_KEY"),
        api_secret: configService.get("API_SECRET")
      })
    }),
    CloudinaryModule.forRoot({
  cloudinary_url: process.env.CLOUDINARY_URL,
}),
    AuthModule,
    ProfileModule,
    // UsersModule,
    CourseCategoryModule,
    CourseModule,
    // AssignedCourseModule,
    // PurchasedCourseModule,
    // RatingModule,
    UnitModule,
    LessonModule,
    LessonFileModule,
    // HomeworkModule,
    // HomeworkSubmissionModule,
    // ExamModule,
    // ExamResultModule,
    // QuestionModule,
    // QuestionAnswerModule
  ],
  controllers: [AppController],
  providers: [AppService]
})
export class AppModule {}
