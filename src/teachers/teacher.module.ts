import { Module } from '@nestjs/common';
import { TeachersService } from './teacher.service';
import { TeachersController } from './teacher.controller';

@Module({
  providers: [TeachersService],
  controllers: [TeachersController],
})
export class TeachersModule {}
