import { Module } from '@nestjs/common';
import { ApplicationsService } from './applications.service';
import { ApplicationsController } from './applications.controller';
import { StudentsModule } from '../students/student.module';
import { TeachersModule } from '../teachers/teacher.module';

@Module({
  imports: [StudentsModule, TeachersModule],
  providers: [ApplicationsService],
  controllers: [ApplicationsController],
})
export class ApplicationsModule {}