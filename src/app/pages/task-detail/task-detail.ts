import { Component, computed, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-detail',
  imports: [DatePipe, RouterLink],
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.css'
})
export class TaskDetail {
  id = input.required<string>();   // filled from the URL: /tasks/:id

  private taskService = inject(TaskService);
  task = computed(() => this.taskService.getById(Number(this.id())));
}
