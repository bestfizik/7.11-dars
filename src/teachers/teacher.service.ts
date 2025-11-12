import { Injectable } from '@nestjs/common';
import { postgresDataSource } from '../database/postgres.providers';
import { Teacher } from '../entities/teacher.entity';

@Injectable()
export class TeachersService {
  private repo = postgresDataSource.getRepository(Teacher);

  findAll() {
    return this.repo.find()
  }

  findOne(id: number) {
    return this.repo.findOneBy({ id })
  }

  create(data: Partial<Teacher>) {
    return this.repo.save(this.repo.create(data))
  }

  update(id: number, data: Partial<Teacher>) {
    return this.repo.update(id, data)
  }

  remove(id: number) {
    return this.repo.delete(id)
  }
}
