import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Student } from '../entities/student.entity';
import { Group } from '../entities/group.entity';

@Entity()
export class Attendance {
  @PrimaryGeneratedColumn()
   id: number
   
  @ManyToOne(() => Student, { nullable: true })
   student: Student

  @ManyToOne(() => Group, { nullable: true })
   group: Group

  @Column()

   date: Date
  @Column()

   status: string
}