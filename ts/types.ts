export type TaskStatus = 'todo' | 'in-progress' | 'done';

export type Priority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  priority: Priority;
  createdAt: number;
}

export interface BoardState {
  tasks: Task[];
  searchQuery: string;
  filterPriority: Priority | 'all';
}