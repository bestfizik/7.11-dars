import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Student } from './student.entity';
import { Teacher } from './teacher.entity';

@Entity()
export class Application {
    @PrimaryGeneratedColumn()
    id: number

    @ManyToOne(() => Student, { nullable: true })
    student: Student

    @ManyToOne(() => Teacher, { nullable: true })
    teacher: Teacher

    @Column()
    content: string

    @Column({ default: 'new' })
    status: string
    
    @CreateDateColumn()
    createdAt: Date
}