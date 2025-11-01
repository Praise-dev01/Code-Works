import { Component } from '@angular/core';
import { FullCalendarModule } from '@fullcalendar/angular';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import { TasksService, Task } from '../tasks/tasks.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [FullCalendarModule, CommonModule],
  templateUrl: './calendar.component.html',
  styleUrls: ['./calendar.component.css'],
})
export class CalendarComponent {
  calendarOptions: any;
  todaysTasks: Task[] = [];
  selectedTask: Task | null = null; // ✅ for popup

  constructor(private tasksService: TasksService) {
    this.calendarOptions = {
      plugins: [dayGridPlugin, interactionPlugin],
      initialView: 'dayGridMonth',
      eventClick: this.handleEventClick.bind(this), // ✅ when a task is clicked
      dateClick: this.handleDateClick.bind(this),
      events: [],
    };

    // ✅ Load tasks and sync with calendar
    this.tasksService.tasks$.subscribe((tasks: Task[]) => {
      this.calendarOptions.events = tasks
        .filter((task) => task.dueDate)
        .map((task) => ({
          title: task.title,
          date: task.dueDate,
          extendedProps: {
            description: task.description,
            id: task.id,
          },
        }));

      // ✅ Compute today's tasks
      const today = new Date();
      const todayStr = today.toISOString().split('T')[0]; // YYYY-MM-DD
      this.todaysTasks = tasks.filter((task) => {
        if (!task.dueDate) return false;
        const due = new Date(task.dueDate).toISOString().split('T')[0];
        return due === todayStr;
      });
    });
  }

  // ✅ When a date (not event) is clicked
  handleDateClick(arg: any) {
    alert('You clicked on date: ' + arg.dateStr);
  }

  // ✅ When an event (task) is clicked
  handleEventClick(info: any) {
    const { title, start, extendedProps } = info.event;
    this.selectedTask = {
      id: extendedProps.id,
      title,
      description: extendedProps.description,
      dueDate: start,
      is_completed: false,
    };
  }

  // ✅ Close the popup
  closePopup() {
    this.selectedTask = null;
  }
}
