import { Component, output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { NewTask } from '../../models/task.model';

@Component({
  selector: 'app-task-form',
  imports: [FormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css'
})
export class TaskForm {
  taskAdded = output<NewTask>();

  model: NewTask = this.createEmpty();

  onSubmit(form: NgForm) {
    if (form.invalid) return;

    this.taskAdded.emit({ ...this.model });

    this.model = this.createEmpty();
    form.resetForm(this.model);
  }

  private createEmpty(): NewTask {
    return { title: '', description: '', isCompleted: false, dueDate: '', priority: 'medium' };
  }
}
