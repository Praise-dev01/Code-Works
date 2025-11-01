import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { TasksService, Task } from '../tasks/tasks.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatCardModule,
    MatButtonModule,
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent implements OnInit {
  displayedColumns: string[] = ['id', 'title', 'status', 'dueDate'];
  dataSource = new MatTableDataSource<Task>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private tasksService: TasksService) {}

  ngOnInit() {
    this.loadTasks();
  }

loadTasks() {
  this.tasksService.getTasks().subscribe((tasks) => {
    console.log('✅ Tasks fetched from backend:', tasks);  // Log the tasks here

    // Map over tasks and only modify dueDate, don't touch status
    this.dataSource.data = tasks.map((task) => ({
      ...task,
      dueDate: task.dueDate || '-',  // Only modify dueDate if it's missing
    }));

    console.log('Tasks after mapping:', this.dataSource.data);  // Log after mapping

    // Make sure paginator is set if available
    if (this.paginator) {
      this.dataSource.paginator = this.paginator;
    }
  });
}



  refreshTasks() {
    this.loadTasks();
  }
}
