export interface Task {
  id: number;
  title: string;
  description: string;
  isCompleted: boolean;
  dueDate: string; // format: 'YYYY-MM-DD'
  priority: 'low' | 'medium' | 'high'
}
export type NewTask = Omit<Task, 'id'>;
