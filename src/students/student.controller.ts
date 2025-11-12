import { Controller, Get, Post, Patch, Delete, Param, Body } from '@nestjs/common';
import { StudentsService } from './student.service';

@Controller('students')
export class StudentsController {
  constructor(private service: StudentsService) {}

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
}
