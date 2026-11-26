import { useTasks } from '../Context/TaskContext';
import { TaskItem } from './TaskItem';

export const TaskList = () => {
  const { filteredTasks } = useTasks();

  if (filteredTasks.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-200 bg-white/70 px-4 py-10 text-center">
        <p className="text-sm font-medium text-slate-600">No tasks found</p>
        <p className="mt-1 text-xs text-slate-400">
          Add a new task or adjust your search and priority filter.
        </p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200/80
     bg-white/75 p-1.5 shadow-2xs">
      {filteredTasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
};