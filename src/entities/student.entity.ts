import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Group } from '../entities/group.entity';

@Entity()
export class Student {
  @PrimaryGeneratedColumn() 
  id: number

  @Column()
  name: string

  @Column({ unique: true })
  email: string

  @ManyToOne(() => Group, group => group.students, { nullable: true })
  group: Group
}
