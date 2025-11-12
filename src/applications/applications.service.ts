import { Injectable } from '@nestjs/common';
import { postgresDataSource } from '../database/postgres.providers';
import { Application } from '../entities/application.entity';
import { getMongoDb } from '../database/mongo.providers';

@Injectable()
export class ApplicationsService {
  private repo = postgresDataSource.getRepository(Application)
  async create(data: Partial<Application>) {
    const app = await this.repo.save(this.repo.create(data))
    const db = getMongoDb('crm_logs')
    await db.collection('logs').insertOne({ action: 'create_application', applicationId: app.id, createdAt: new Date() })
    return app
  }
  findAll() {
    return this.repo.find({ relations: ['student', 'teacher'] })
  }
  findOne(id: number) {
    return this.repo.findOne({ where: { id }, relations: ['student', 'teacher'] })
  }
  async update(id: number, data: Partial<Application>) {
    return await this.repo.update(id, data);
  }
  
  remove(id: number) {
    return this.repo.delete(id)
  }
  findByDate(date: string) {
    const d = new Date(date);
    const start = new Date(d.setHours(0, 0, 0, 0))
    const end = new Date(d.setHours(23, 59, 59, 999))
    return this.repo.createQueryBuilder('a').where('a.createdAt BETWEEN :start AND :end', { start, end }).getMany()
  }
}