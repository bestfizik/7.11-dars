import { Injectable } from '@nestjs/common';
import { postgresDataSource } from '../database/postgres.providers';
import { Payment } from '../entities/payment.entity';
import { getMongoDb } from '../database/mongo.providers';

@Injectable()
export class PaymentsService {
  private repo = postgresDataSource.getRepository(Payment)
  async create(data: Partial<Payment>) {
    const p = await this.repo.save(this.repo.create(data))
    const db = getMongoDb('crm_logs');
    await db.collection('logs').insertOne({ action: 'create_payment', paymentId: p.id, amount: p.amount, createdAt: new Date() })
    return p;
  }
  findAll() {
    return this.repo.find({ relations: ['student'] })
  }
  findOne(id: number) {
    return this.repo.findOne({ where: { id }, relations: ['student'] })
  }
  update(id: number, data: Partial<Payment>) {
    return this.repo.update(id, data)
  }
  remove(id: number) {
    return this.repo.delete(id)
  }
  findByStudent(studentId: number) {
    return this.repo.find({ where: { student: { id: studentId } }, relations: ['student'] } as any)
  }
}