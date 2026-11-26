import { useMemo } from 'react';
import { useTasks } from '../Context/TaskContext';
import type { PriorityFilter } from '../types/task';

const FILTER_KEYS: PriorityFilter[] = ['All', 'High', 'Medium', 'Low'];

export const SearchBar = () => {
  const {
    tasks,
    searchQuery,
    setSearchQuery,
    priorityFilter,
    setPriorityFilter,
  } = useTasks();

  const counts = useMemo<Record<PriorityFilter, number>>(
    () => ({
      All: tasks.length,
      High: tasks.filter((t) => t.priority === 'High').length,
      Medium: tasks.filter((t) => t.priority === 'Medium').length,
      Low: tasks.filter((t) => t.priority === 'Low').length,
    }),
    [tasks]
  );

  return (
    <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative flex-1 sm:max-w-xs">
        <svg
          className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search tasks by title or description..."
          aria-label="Search tasks by title or description"
          className="w-full rounded-lg border border-slate-200 bg-white py-1.5 pr-3 pl-8.5 text-xs text-slate-800 placeholder-slate-400 transition focus:border-[#4f46e5] focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap items-center gap-1.5 text-xs">
        {FILTER_KEYS.map((key) => {
          const isSelected = priorityFilter === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setPriorityFilter(key)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition focus:outline-none ${
                isSelected
                  ? 'bg-[#4f46e5] text-white shadow-2xs'
                  : 'text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              <span>{key}</span>
              <span
                className={
                  isSelected
                    ? 'rounded bg-white/20 px-1.5 py-0.2 text-[10px] text-white'
                    : 'text-slate-400'
                }
              >
                {counts[key]}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};