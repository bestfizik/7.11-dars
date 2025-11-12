import { Injectable } from '@nestjs/common';
import { postgresDataSource } from '../database/postgres.providers';
import { Student } from '../entities/student.entity';

@Injectable()
export class StudentsService {
  private repo = postgresDataSource.getRepository(Student)

  findAll() {
    return this.repo.find({ relations: ['group'] })
  }

  findOne(id: number) {
    return this.repo.findOne({ where: { id }, relations: ['group'] })
  }

  create(data: Partial<Student>) {
    return this.repo.save(this.repo.create(data))
  }

  update(id: number, data: Partial<Student>) {
    return this.repo.update(id, data)
  }

  remove(id: number) {
    return this.repo.delete(id)
  }
}
