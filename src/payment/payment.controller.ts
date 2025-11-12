import { Controller, Get, Post, Patch, Delete, Param, Body, Query, ParseIntPipe } from '@nestjs/common';
import { PaymentsService } from './payment.service';

@Controller('payments')
export class PaymentsController {
  constructor(private svc: PaymentsService) { }
  @Get()
  getAll() {
    return this.svc.findAll()
  }
  @Get(':id')
  getOne(@Param('id', ParseIntPipe) id: number) {
    return this.svc.findOne(id)
  }
  @Post()
  create(@Body() body) {
    return this.svc.create({ ...body, date: body.date ? new Date(body.date) : new Date() })
  }
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() body) {
    return this.svc.update(id, body)
  }
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.svc.remove(id)
  }
  @Get('student/:studentId')
  byStudent(@Param('studentId', ParseIntPipe) studentId: number) {
    return this.svc.findByStudent(studentId)
  }
}