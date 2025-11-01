import { Body, Controller, Get, Param, Post, Put, Delete } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { Task } from './task.entity';
import { Patch } from '@nestjs/common';


@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  findAll(): Promise<Task[]> {
    return this.tasksService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number): Promise<Task> {
    return this.tasksService.findOne(id);
  }

  @Post()
  create(@Body() taskData: CreateTaskDto): Promise<Task> {
    // explicitly tell TypeScript it's a CreateTaskDto
    return this.tasksService.create(taskData);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() taskData: CreateTaskDto): Promise<Task> {
    return this.tasksService.update(id, taskData);
  }
  @Patch(':id')
async patch(@Param('id') id: number, @Body() taskData: Partial<Task>): Promise<Task> {
  return this.tasksService.update(id, taskData);
}


  @Delete(':id')
  remove(@Param('id') id: number): Promise<void> {
    return this.tasksService.remove(id);
  }
}
