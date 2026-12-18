import { Component, computed, inject } from '@angular/core';
import { NewTask } from '../../models/task.model';
import { TaskService } from '../../services/task.service';
import { TaskItem } from '../task-item/task-item';
import { TaskForm } from '../task-form/task-form';

@Component({
  selector: 'app-task-list',
  imports: [TaskItem, TaskForm],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})
export class TaskList {
  private taskService = inject(TaskService);

  tasks = this.taskService.tasks;
  completedCount = computed(() => this.tasks().filter(t => t.isCompleted).length);

  addTask(newTask: NewTask) { this.taskService.add(newTask); }
  toggleTask(id: number) { this.taskService.toggle(id); }
  deleteTask(id: number) { this.taskService.delete(id); }
}
