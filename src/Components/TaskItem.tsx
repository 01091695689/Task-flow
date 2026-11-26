import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { useTasks } from '../Context/TaskContext';
import type { Priority, Task } from '../types/task';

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

const getPriorityTextColor = (priority: Priority): string => {
  switch (priority) {
    case 'High':
      return 'text-rose-600';
    case 'Medium':
      return 'text-amber-600';
    case 'Low':
      return 'text-emerald-600';
  }
};

const EditTaskForm = ({
  task,
  onClose,
  onSave,
}: {
  task: Task;
  onClose: () => void;
  onSave: (input: {
    title: string;
    description: string;
    priority: Priority;
  }) => void;
}) => {
  const [editTitle, setEditTitle] = useState<string>(task.title);
  const [editDescription, setEditDescription] = useState<string>(
    task.description ?? ''
  );
  const [editPriority, setEditPriority] = useState<Priority>(task.priority);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    onSave({
      title: editTitle,
      description: editDescription,
      priority: editPriority,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3.5 rounded-2xl border border-[#4f46e5]/30 bg-white p-4 shadow-xs sm:p-5"
    >
      <div className="flex items-center justify-between text-xs">
        <span className="inline-flex items-center gap-1.5 font-semibold text-[#4f46e5]">
          <svg
            className="h-3.5 w-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
          </svg>
          <span>Editing Task</span>
        </span>
        <span className="text-[11px] text-slate-400">Esc to cancel</span>
      </div>

      <div className="space-y-1">
        <label className="block text-[11px] font-medium text-slate-400">
          Task Title
        </label>
        <input
          type="text"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          aria-label="Edit task title"
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-[#4f46e5] focus:outline-none"
        />
      </div>

      <div className="space-y-1">
        <label className="block text-[11px] font-medium text-slate-400">
          Description
        </label>
        <textarea
          rows={2}
          value={editDescription}
          onChange={(e) => setEditDescription(e.target.value)}
          placeholder="Add description..."
          aria-label="Edit task description"
          className="w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600 focus:border-[#4f46e5] focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-400">Priority:</span>
          <div className="relative flex items-center">
            <span
              className={`pointer-events-none absolute left-2.5 h-2 w-2 rounded-full ${getPriorityDotColor(
                editPriority
              )}`}
            />
            <select
              value={editPriority}
              onChange={(e) => setEditPriority(e.target.value as Priority)}
              aria-label="Edit task priority"
              className="rounded-lg border border-slate-200 bg-white py-1 pr-6 pl-6 text-xs font-medium text-slate-700 focus:border-[#4f46e5] focus:outline-none"
            >
              {PRIORITIES.map((item) => (
                <option key={item} value={item}>
                  {item} Priority
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-100 focus:outline-none"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#4f46e5] px-3.5 py-1.5 text-xs font-semibold text-white shadow-2xs transition hover:bg-[#4338ca] focus:outline-none"
          >
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              aria-hidden="true"
            >
              <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
              <polyline points="17 21 17 13 7 13 7 21" />
              <polyline points="7 3 7 8 15 8" />
            </svg>
            <span>Save Changes</span>
          </button>
        </div>
      </div>
    </form>
  );
};

export const TaskItem = ({ task }: { task: Task }) => {
  const {
    editingTaskId,
    setEditingTaskId,
    updateTask,
    deleteTask,
    toggleTaskStatus,
  } = useTasks();

  const isEditing = editingTaskId === task.id;

  if (isEditing) {
    return (
      <EditTaskForm
        key={task.id}
        task={task}
        onClose={() => setEditingTaskId(null)}
        onSave={(input) => updateTask(task.id, input)}
      />
    );
  }

  return (
    <div className="group flex items-start justify-between gap-3 rounded-xl border border-transparent px-3.5 py-3 transition hover:border-slate-200/80 hover:bg-white">
      <div className="flex items-start gap-3">
        <button
          type="button"
          onClick={() => toggleTaskStatus(task.id)}
          aria-label={task.completed ? 'Mark as active' : 'Mark as completed'}
          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition focus:outline-none ${
            task.completed
              ? 'border-[#4f46e5] bg-[#4f46e5] text-white'
              : 'border-slate-300 bg-white text-transparent hover:border-[#4f46e5]'
          }`}
        >
          <svg
            className="h-3 w-3"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            aria-hidden="true"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </button>

        <div className="space-y-0.5">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`text-sm font-medium ${
                task.completed
                  ? 'text-slate-400 line-through'
                  : 'text-slate-800'
              }`}
            >
              {task.title}
            </span>

            <span
              className={`inline-flex items-center gap-1 text-[11px] font-medium ${
                task.completed
                  ? 'text-slate-400'
                  : getPriorityTextColor(task.priority)
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  task.completed
                    ? 'bg-slate-300'
                    : getPriorityDotColor(task.priority)
                }`}
              />
              {task.priority}
            </span>
          </div>

          {task.description && (
            <p
              className={`text-xs ${
                task.completed ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              {task.description}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => setEditingTaskId(task.id)}
          aria-label="Edit task"
          title="Edit"
          className="rounded-md p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus:outline-none"
        >
          <svg
            className="h-3.5 w-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
          </svg>
        </button>

        <button
          type="button"
          onClick={() => deleteTask(task.id)}
          aria-label="Delete task"
          title="Delete"
          className="rounded-md p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 focus:outline-none"
        >
          <svg
            className="h-3.5 w-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M3 6h18" />
            <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
            <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
          </svg>
        </button>
      </div>
    </div>
  );
};