/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { ReactNode } from 'react';
import type {
  PriorityFilter,
  Task,
  TaskContextValue,
  TaskInput,
} from '../types/task';

const STORAGE_KEY = 'taskflow_tasks_v1';

const INITIAL_SAMPLE_TASKS: Task[] = [
  {
    id: 'sample-1',
    title: 'Design System Documentation & Token Sync',
    description:
      'Update Figma token variables to match Tailwind CSS v4 color specs for the upcoming release.',
    priority: 'High',
    completed: false,
    createdAt: '2026-11-26T10:00:00.000Z',
  },
  {
    id: 'sample-2',
    title: 'Refactor Authentication Hook & JWT Refresh',
    description:
      'Implement silent token rotation and secure httpOnly cookie storage strategy.',
    priority: 'High',
    completed: false,
    createdAt: '2026-11-26T10:05:00.000Z',
  },
  {
    id: 'sample-3',
    title: 'Weekly Sprint Retrospective & Demo',
    description:
      'Prepare milestone slide deck showcasing completed user stories and velocity metrics.',
    priority: 'Medium',
    completed: false,
    createdAt: '2026-11-26T10:10:00.000Z',
  },
  {
    id: 'sample-4',
    title: 'Setup Next.js 15 Monorepo with Turborepo',
    description:
      'Configured shared UI library, ESLint, Prettier, and TypeScript base config.',
    priority: 'Low',
    completed: true,
    createdAt: '2026-11-26T10:15:00.000Z',
  },
  {
    id: 'sample-5',
    title: 'Conduct User Research Interviews',
    description:
      'Recorded feedback from 4 cohort leads on assignment progression.',
    priority: 'Medium',
    completed: true,
    createdAt: '2026-11-26T10:20:00.000Z',
  },
];

const loadTasksFromStorage = (): Task[] => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_SAMPLE_TASKS;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return INITIAL_SAMPLE_TASKS;
    return parsed as Task[];
  } catch {
    return INITIAL_SAMPLE_TASKS;
  }
};

const createTaskId = (): string => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
};

const TaskContext = createContext<TaskContextValue | undefined>(undefined);

export const TaskProvider = ({ children }: { children: ReactNode }) => {
  const [tasks, setTasks] = useState<Task[]>(() => loadTasksFromStorage());
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>('All');
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore storage write errors
    }
  }, [tasks]);

  const addTask = useCallback((input: TaskInput): boolean => {
    const trimmedTitle = input.title.trim();
    if (!trimmedTitle) return false;

    const trimmedDescription = input.description?.trim() ?? '';

    const newTask: Task = {
      id: createTaskId(),
      title: trimmedTitle,
      description: trimmedDescription ? trimmedDescription : undefined,
      priority: input.priority,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setTasks((prevTasks: Task[]) => [newTask, ...prevTasks]);
    return true;
  }, []);

  const updateTask = useCallback((id: string, input: TaskInput): boolean => {
    const trimmedTitle = input.title.trim();
    if (!trimmedTitle) return false;

    const trimmedDescription = input.description?.trim() ?? '';

    setTasks((prevTasks: Task[]) =>
      prevTasks.map((task: Task) =>
        task.id === id
          ? {
              ...task,
              title: trimmedTitle,
              description: trimmedDescription ? trimmedDescription : undefined,
              priority: input.priority,
            }
          : task
      )
    );

    setEditingTaskId(null);
    return true;
  }, []);

  const deleteTask = useCallback((id: string): void => {
    setTasks((prevTasks: Task[]) =>
      prevTasks.filter((task: Task) => task.id !== id)
    );
    setEditingTaskId((currentId: string | null) =>
      currentId === id ? null : currentId
    );
  }, []);

  const toggleTaskStatus = useCallback((id: string): void => {
    setTasks((prevTasks: Task[]) =>
      prevTasks.map((task: Task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }, []);

  const filteredTasks = useMemo<Task[]>(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return tasks.filter((task: Task) => {
      const matchesPriority =
        priorityFilter === 'All' || task.priority === priorityFilter;

      if (!matchesPriority) return false;
      if (!normalizedQuery) return true;

      const titleMatch = task.title.toLowerCase().includes(normalizedQuery);
      const descriptionMatch = task.description
        ? task.description.toLowerCase().includes(normalizedQuery)
        : false;

      return titleMatch || descriptionMatch;
    });
  }, [tasks, searchQuery, priorityFilter]);

  const value = useMemo<TaskContextValue>(
    () => ({
      tasks,
      filteredTasks,
      searchQuery,
      setSearchQuery,
      priorityFilter,
      setPriorityFilter,
      editingTaskId,
      setEditingTaskId,
      addTask,
      updateTask,
      deleteTask,
      toggleTaskStatus,
    }),
    [
      tasks,
      filteredTasks,
      searchQuery,
      priorityFilter,
      editingTaskId,
      addTask,
      updateTask,
      deleteTask,
      toggleTaskStatus,
    ]
  );

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};

export const useTasks = (): TaskContextValue => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
};