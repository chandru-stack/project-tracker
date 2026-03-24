export type Priority = 'high' | 'medium' | 'low';
export type Status = 'todo' | 'in-progress' | 'in-review' | 'done';

export interface Task {
  id: string;
  title: string;
  assignee: {
    name: string;
    initials: string;
    color: string;
  };
  priority: Priority;
  status: Status;
  dueDate: Date;
  startDate?: Date;
}

export interface User {
  id: string;
  name: string;
  initials: string;
  color: string;
}

export interface Filters {
  statuses: Status[];
  priorities: Priority[];
  assignees: string[];
  dueDateFrom?: Date;
  dueDateTo?: Date;
}

export type ViewType = 'kanban' | 'list' | 'timeline';
export type SortField = 'title' | 'priority' | 'dueDate';
export type SortDirection = 'asc' | 'desc';
