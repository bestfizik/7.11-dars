import { Controller, Get, Post, Patch, Delete, Param, Body } from '@nestjs/common';
import { GroupsService } from './group.service';

@Controller('groups')
export class GroupsController {
  constructor(private service: GroupsService) {}

  @Get() getAll() {
    return this.service.findAll()
  }

  @Get(':id') getOne(@Param('id') id: number) {
    return this.service.findOne(id)
  }

  @Post() create(@Body() body) {
    return this.service.create(body)
  }

  @Patch(':id') update(@Param('id') id: number, @Body() body) {
    return this.service.update(id, body)
  }

  @Delete(':id') remove(@Param('id') id: number) {
    return this.service.remove(id)
  }

  @Patch(':id/teacher') assignTeacher(@Param('id') id: number, @Body('teacherId') teacherId: number) {
    return this.service.assignTeacher(id, teacherId)
  }
}
