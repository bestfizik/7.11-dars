import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/user.module';
import { TeachersModule } from './teachers/teacher.module';
import { StudentsModule } from './students/student.module';
import { GroupsModule } from './groups/group.module';
import { ApplicationsModule } from './applications/applications.module';
import { PaymentsModule } from './payment/payment.module';
import { AttendanceModule } from './attendance/attendance.module';

@Module({
  imports: [
    DatabaseModule,
    AuthModule,
    UsersModule,
    TeachersModule,
    StudentsModule,
    GroupsModule,
    ApplicationsModule,
    PaymentsModule,
    AttendanceModule,
  ],
})
export class AppModule {}