import { Injectable } from '@nestjs/common';
import { postgresDataSource } from '../database/postgres.providers';
import { User } from '../entities/user.entity';

@Injectable()
export class UsersService {
  private repo = postgresDataSource.getRepository(User)

  findAll() {
    return this.repo.find()
  }

  findOne(id: number) {
    return this.repo.findOneBy({ id })
  }

  create(data: Partial<User>) {
    return this.repo.save(this.repo.create(data))
  }

  update(id: number, data: Partial<User>) {
    return this.repo.update(id, data)
  }

  remove(id: number) {
    return this.repo.delete(id)
  }

  findByEmail(email: string) {
    return this.repo.findOneBy({ email })
  }
}
