import { BadRequestException, Module } from '@nestjs/common';
import { MulterModule } from '@nestjs/platform-express';
import { FileUploadController } from './file.upload.controller';
import * as multer from 'multer';
@Module({
  imports: [
    MulterModule.register({
      storage: multer.memoryStorage(),
      fileFilter: (req, file, cb) => {
        if (!file.mimetype.match(/^(image|video|application)\//)) {
          return cb(
            new BadRequestException('Only images,videos and document files are allowed!'),
            false,
          );
        }
        cb(null, true);
      },
    }),
  ],
  controllers: [FileUploadController],
})
export class FileUploadModule {}

