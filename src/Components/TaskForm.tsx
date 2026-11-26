import { useState } from 'react';
import type { FormEvent } from 'react';
import { useTasks } from '../Context/TaskContext';
import type { Priority } from '../types/task';

const PRIORITIES: Priority[] = ['High', 'Medium', 'Low'];

const getPriorityDotColor = (priority: Priority): string => {
  switch (priority) {
    case 'High':
      return 'bg-rose-500';
    case 'Medium':
      return 'bg-amber-500';
    case 'Low':
      return 'bg-emerald-500';
  }
};

export const TaskForm = () => {
  const { addTask } = useTasks();
  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [priority, setPriority] = useState<Priority>('Medium');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const created = addTask({ title, description, priority });
    if (!created) {
      setError('Please enter a task title.');
      return;
    }
    setTitle('');
    setDescription('');
    setPriority('Medium');
    setError(null);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs sm:p-5"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 items-center gap-2.5">
          <svg
            className="h-4 w-4 shrink-0 text-[#4f46e5]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
          </svg>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What needs to be done?"
            aria-label="What needs to be done?"
            className="w-full bg-transparent text-sm font-medium text-slate-900 placeholder-slate-400 focus:outline-none"
          />
        </div>

        <div className="flex items-center justify-between gap-2.5 sm:justify-end">
          <div className="relative flex items-center">
            <span
              className={`pointer-events-none absolute left-2.5 h-2 w-2 rounded-full ${getPriorityDotColor(
                priority
              )}`}
            />
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
              aria-label="Task priority"
              className="rounded-lg border border-slate-200 bg-white py-1.5 pr-7 pl-6 text-xs font-medium text-slate-700 transition hover:border-slate-300 focus:border-[#4f46e5] focus:outline-none"
            >
              {PRIORITIES.map((item) => (
                <option key={item} value={item}>
                  {item} Priority
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#4f46e5] px-4 py-1.5 text-xs font-semibold text-white shadow-2xs transition hover:bg-[#4338ca] focus:outline-none"
          >
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              aria-hidden="true"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
            <span>Add Task</span>
          </button>
        </div>
      </div>

      <div className="rounded-xl bg-slate-50/90 px-3 py-2">
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Add a short description (optional)..."
          aria-label="Add a short description"
          className="w-full bg-transparent text-xs text-slate-600 placeholder-slate-400 focus:outline-none"
        />
      </div>

      {error && <p className="text-xs font-medium text-rose-600">{error}</p>}
    </form>
  );
};