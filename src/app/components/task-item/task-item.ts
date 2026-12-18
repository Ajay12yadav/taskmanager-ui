import { Component, input, output } from '@angular/core';
import { DatePipe} from '@angular/common';
import { Task } from '../../models/task.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-task-item',
  imports: [DatePipe , RouterLink],
  templateUrl: './task-item.html',
  styleUrl: './task-item.css'
})
export class TaskItem {
  task = input.required<Task>();   // data coming IN from the parent

  toggled = output<number>();      // events going OUT to the parent
  deleted = output<number>();
}
