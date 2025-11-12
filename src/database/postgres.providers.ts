import { DataSource } from 'typeorm';
import { User } from '../entities/user.entity';
import { Teacher } from '../entities/teacher.entity';
import { Student } from '../entities/student.entity';
import { Group } from '../entities/group.entity';
import { Application } from '../entities/application.entity';
import { Payment } from '../entities/payment.entity';
import { Attendance} from '../entities/attendance.entity';

export const postgresDataSource = new DataSource({
  type: 'postgres',
  host: process.env.POSTGRES_HOST || 'localhost',
  port: +(process.env.POSTGRES_PORT || 5432),
  username: process.env.POSTGRES_USER || 'postgres',
  password: process.env.POSTGRES_PASSWORD || 'postgres',
  database: process.env.POSTGRES_DB || 'crmdb',
  entities: [User, Teacher, Student, Group, Application, Payment, Attendance],
  synchronize: true
})

export const postgresProviders = [
  {
    provide: 'POSTGRES_DATA_SOURCE',
    useValue: postgresDataSource,
  },
]