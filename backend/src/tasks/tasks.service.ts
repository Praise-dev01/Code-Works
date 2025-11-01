import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { User } from 'src/users/user.entity';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private taskRepository: Repository<Task>,
  ) {}

  // Get all tasks
  async findAll(): Promise<Task[]> {
    return this.taskRepository.find({ relations: ['user'] }); // Include user info
  }

 async findOne(id: number): Promise<Task> {
  const task = await this.taskRepository.findOne({ where: { id } });
  if (!task) {
    throw new Error(`Task with ID ${id} not found`);
  }
  return task;
}


  // ✅ Create a new task linked to a user
  async create(createTaskDto: CreateTaskDto, user?: User): Promise<Task> {
    const newTask = this.taskRepository.create({
      ...createTaskDto,
      user, // attach the user if provided
    });
    return this.taskRepository.save(newTask);
  }

async update(id: number, updatedData: Partial<Task>): Promise<Task> {
  const task = await this.taskRepository.findOne({ where: { id } });
  if (!task) {
    throw new Error(`Task with ID ${id} not found`);
  }

  Object.assign(task, updatedData);
  return this.taskRepository.save(task);
}

  // Delete a task
  async remove(id: number): Promise<void> {
    await this.taskRepository.delete(id);
  }
}
