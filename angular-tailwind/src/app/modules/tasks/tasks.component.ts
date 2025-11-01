import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TasksService } from './tasks.service';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.css']
})
export class TasksComponent implements OnInit {
  newTask: string = '';
  newDescription: string = ''; // ✅ added for task description
  dueDate: string = '';
  tasks: any[] = [];
  editing: boolean = false; // ✅ track editing state

  constructor(private tasksService: TasksService) {}

  ngOnInit() {
    this.loadTasks();
  }

  // ✅ Load all tasks from backend
  loadTasks() {
    this.tasksService.getTasks().subscribe(tasks => {
      // add editing state property to each task
      this.tasks = tasks.map(task => ({
        ...task,
        isEditing: false
      }));
    });
  }

  // ✅ Add new task
  addTask() {
    if (this.newTask.trim()) {
      const taskData = {
        title: this.newTask.trim(),
        description: this.newDescription.trim() || '', // include description
        dueDate: this.dueDate || undefined,
        is_completed: false
      };

      this.tasksService.createTask(taskData).subscribe(() => {
        this.loadTasks(); // refresh list
        this.newTask = '';
        this.newDescription = ''; // clear description input
        this.dueDate = '';
      });
    }
  }

  // ✅ Toggle completion state of task
  toggleTask(task: any) {
    const updated = { is_completed: !task.is_completed };
    this.tasksService.updateTask(task.id, updated).subscribe(() => {
      this.loadTasks();
    });
  }

  // ✅ Delete a task
  deleteTask(task: any) {
    this.tasksService.deleteTask(task.id).subscribe(() => {
      this.loadTasks();
    });
  }

  // ✅ Enable edit mode for a task
  editTask(task: any) {
    task.isEditing = true;
  }

  // ✅ Save edited task to backend
  saveTask(task: any) {
    task.isEditing = false;
    const updatedTask = {
      title: task.title,
      description: task.description, // include updated description
      dueDate: task.dueDate,
      is_completed: task.is_completed
    };

    this.tasksService.updateTask(task.id, updatedTask).subscribe(() => {
      console.log('Task updated successfully:', task);
      this.loadTasks();
    });
  }
}
