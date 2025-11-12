import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Student } from '../entities/student.entity';

@Entity()
export class Payment {
  @PrimaryGeneratedColumn()
   id: number

  @ManyToOne(() => Student, { nullable: true })
   student: Student

  @Column('decimal', { precision: 10, scale: 2 })
   amount: number

  @Column()
   date: Date

  @Column({ default: 'completed' })
   status: string
   
  @Column({ nullable: true })
   paymentMethod: string
}