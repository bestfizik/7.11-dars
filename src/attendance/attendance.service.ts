import { Injectable } from '@nestjs/common';
import { postgresDataSource } from '../database/postgres.providers';
import { Attendance } from '../entities/attendance.entity';

@Injectable()
export class AttendanceService {
  private repo = postgresDataSource.getRepository(Attendance)
  create(data: Partial<Attendance>) {
    return this.repo.save(this.repo.create(data))
  }
  findAll() {
    return this.repo.find({ relations: ['student', 'group'] })
  }
  findByDate(date: string) {
    const d = new Date(date)
    const start = new Date(d.setHours(0, 0, 0, 0))
    const end = new Date(d.setHours(23, 59, 59, 999))
    return this.repo.createQueryBuilder('a').where('a.date BETWEEN :start AND :end', { start, end }).getMany()
  }
  findByStudent(studentId: number) {
    return this.repo.find({ where: { student: { id: studentId } } as any, relations: ['student', 'group'] })
  }
  update(id: number, data: Partial<Attendance>) {
    return this.repo.update(id, data)
  }
  remove(id: number) {
    return this.repo.delete(id)
  }
}