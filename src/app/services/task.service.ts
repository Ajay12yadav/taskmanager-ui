import { Injectable, signal } from '@angular/core';
import { Task, NewTask } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly _tasks = signal<Task[]>([
    { id: 1, title: 'Learn Angular basics', description: 'Components, templates, binding', isCompleted: true, dueDate: '2026-12-18', priority: 'low' },
    { id: 2, title: 'Build the task list', description: 'Use input() and output()', isCompleted: false, dueDate: '2026-12-20', priority: 'medium' },
    { id: 3, title: 'Create .NET Web API', description: 'Controllers and Entity Framework', isCompleted: false, dueDate: '2026-12-28', priority: 'high' }
  ]);

  readonly tasks = this._tasks.asReadonly();

  getById(id: number): Task | undefined {
    return this._tasks().find(t => t.id === id);
  }

  add(newTask: NewTask) {
    const nextId = Math.max(0, ...this._tasks().map(t => t.id)) + 1;
    this._tasks.update(list => [...list, { ...newTask, id: nextId }]);
  }

  toggle(id: number) {
    this._tasks.update(list =>
      list.map(t => (t.id === id ? { ...t, isCompleted: !t.isCompleted } : t))
    );
  }

  delete(id: number) {
    this._tasks.update(list => list.filter(t => t.id !== id));
  }
}
