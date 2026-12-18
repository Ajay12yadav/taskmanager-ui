import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { TaskDetail } from './pages/task-detail/task-detail';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
  { path: '', component: Home, title: 'Home' },
  { path: 'about', component: About, title: 'About' },
  { path: 'tasks/:id', component: TaskDetail, title: 'Task details' },
  { path: '**', component: NotFound, title: 'Not found' }
];
