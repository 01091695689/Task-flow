export type Priority = 'High' | 'Medium' | 'Low';

export type PriorityFilter = 'All' | Priority;

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  completed: boolean;
  createdAt: string;
}

export interface TaskInput {
  title: string;
  description?: string;
  priority: Priority;
}

export interface TaskContextValue {
  tasks: Task[];
  filteredTasks: Task[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  priorityFilter: PriorityFilter;
  setPriorityFilter: (filter: PriorityFilter) => void;
  editingTaskId: string | null;
  setEditingTaskId: (id: string | null) => void;
  addTask: (input: TaskInput) => boolean;
  updateTask: (id: string, input: TaskInput) => boolean;
  deleteTask: (id: string) => void;
  toggleTaskStatus: (id: string) => void;
}