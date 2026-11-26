import { useMemo } from 'react';
import type { ReactNode } from 'react';
import { TaskProvider, useTasks } from './Context/TaskContext';
import type { Task } from './types/task';
import { TaskForm } from './Components/TaskForm';
import { SearchBar } from './Components/SearchBar';
import { TaskList } from './Components/TaskList';

const PRIMARY_BLUE = '#4f46e5';

const ProgressHeader = () => {
  const { tasks } = useTasks();

  const completedCount = useMemo(
    () => tasks.filter((task: Task) => task.completed).length,
    [tasks]
  );

  const urgentCount = useMemo(
    () =>
      tasks.filter((task: Task) => !task.completed && task.priority === 'High')
        .length,
    [tasks]
  );

  const percentage =
    tasks.length === 0 ? 0 : Math.round((completedCount / tasks.length) * 100);

  return (
    <header className="space-y-4">
      <div className="flex items-center gap-2.5">
        <div
          style={{ backgroundColor: PRIMARY_BLUE }}
          className="flex h-7 w-7 items-center justify-center rounded-lg text-white shadow-xs"
        >
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            aria-hidden="true"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h1 className="text-lg font-bold tracking-tight text-slate-900">
          TaskFlow
        </h1>
      </div>

      <div className="space-y-3 rounded-2xl border border-slate-200/90 bg-white px-4 py-3.5 shadow-2xs">
        <div className="flex items-center justify-between gap-3 text-xs">
          <span className="shrink-0 font-medium text-slate-600">
            {completedCount} of {tasks.length} tasks completed
          </span>

          <div className="flex shrink-0 items-center gap-2.5">
            <span className="font-semibold text-slate-600">{percentage}%</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200/80 bg-amber-50/90 px-2.5 py-0.5 text-[11px] font-medium text-amber-700">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
              <span>
                {urgentCount} Urgent {urgentCount === 1 ? 'Task' : 'Tasks'}
              </span>
            </span>
          </div>
        </div>

        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            style={{
              width: `${percentage}%`,
              backgroundColor: PRIMARY_BLUE,
            }}
            className="h-full rounded-full transition-all duration-300"
          />
        </div>
      </div>
    </header>
  );
};

const TaskFlowLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen bg-[#f8fafc] px-4 py-8 text-slate-900">
      <main className="mx-auto max-w-2xl space-y-4">
        {children}
        <footer className="pt-4 text-center text-[11px] text-slate-400">
          TaskFlow
        </footer>
      </main>
    </div>
  );
};

export function App() {
  return (
    <TaskProvider>
      <TaskFlowLayout>
        <ProgressHeader />
        <TaskForm />
        <SearchBar />
        <TaskList />
      </TaskFlowLayout>
    </TaskProvider>
  );
}

export default App;