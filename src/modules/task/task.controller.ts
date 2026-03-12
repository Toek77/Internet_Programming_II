/* eslint-disable prettier/prettier */
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { TaskService } from './task.service';

@Controller('tasks')
export class TasksController {
  constructor(private readonly taskService: TaskService) {}

  @Get()
  getAllTasks() {
    return this.taskService.findAll();
  }

  @Post('/')
  createTask(@Body() body: any) {
    return this.taskService.create(body);
  }

  @Get('/:id')
  getTask(@Param('id') id: string) {
    return this.taskService.findOne(+id);
  }

 @Patch('/:id/done')
  markTaskAsDone(@Body() body: any, @Param('id') id: string) {
    return this.taskService.updateTask(id, { ...body, completedAt: new Date() });
  }

  @Patch('/:id/pending')
  markTaskAsPending(@Body() body: any, @Param('id') id: string) {
    return this.taskService.updateTask(id, { ...body, completedAt: null }); 
  }

  @Delete('/:id')
  deleteTask(@Param('id') id: string) {
    return this.taskService.remove(+id);
  }
}