import { Injectable } from '@nestjs/common';
import { postgresDataSource } from '../database/postgres.providers';
import { Group } from '../entities/group.entity';

@Injectable()
export class GroupsService {
  private repo = postgresDataSource.getRepository(Group);

  findAll() {
    return this.repo.find({ relations: ['teacher', 'students'] })
  }

  findOne(id: number) {
    return this.repo.findOne({ where: { id }, relations: ['teacher', 'students'] })
  }

  create(data: Partial<Group>) {
    return this.repo.save(this.repo.create(data))
  }

  update(id: number, data: Partial<Group>) {
    return this.repo.update(id, data)
  }

  remove(id: number) {
    return this.repo.delete(id)
  }

  assignTeacher(groupId: number, teacherId: number) {
    return this.repo.update(groupId, { teacher: { id: teacherId } })
  }
}
