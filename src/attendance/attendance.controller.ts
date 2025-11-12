import { Controller, Get, Post, Patch, Delete, Param, Body, Query, ParseIntPipe } from '@nestjs/common';
import { AttendanceService } from './attendance.service';

@Controller('attendance')
export class AttendanceController {
  constructor(private svc: AttendanceService) { }
  @Get()
  getAll() {
    return this.svc.findAll()
  }
  @Get('date')
  byDate(@Query('date') date: string) {
    return this.svc.findByDate(date)
  }
  @Get('student/:studentId')
  byStudent(@Param('studentId', ParseIntPipe) studentId: number) {
    return this.svc.findByStudent(studentId)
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
}