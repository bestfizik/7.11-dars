import { Entity, PrimaryGeneratedColumn, Column, OneToMany, ManyToOne } from 'typeorm';
import { Teacher } from '../entities/teacher.entity';
import { Student } from '../entities/student.entity';

@Entity()
export class Group {
  @PrimaryGeneratedColumn() id: number

  @Column()
  name: string

  @ManyToOne(() => Teacher, { nullable: true })
  teacher: Teacher

  @OneToMany(() => Student, student => student.group)
  students: Student[]
}
