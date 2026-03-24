import { useDrag, useDrop } from 'react-dnd';
import { Calendar, LayoutList, X } from 'lucide-react';
import { Avatar } from './Avatar';
import { PriorityBadge } from './PriorityBadge';
import type { Task, Status } from '../types';
import { format, isPast, startOfDay } from 'date-fns';

interface KanbanViewProps {
  tasks: Task[];
  onTaskMove: (taskId: string, newStatus: Status) => void;
  onDeleteTask: (taskId: string) => void;
}

const ITEM_TYPE = 'TASK';

interface TaskCardProps {
  task: Task;
  onMove: (taskId: string, newStatus: Status) => void;
  onDelete: (taskId: string) => void;
}

function TaskCard({ task, onMove, onDelete }: TaskCardProps) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: ITEM_TYPE,
    item: { id: task.id, status: task.status },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  const isOverdue = isPast(startOfDay(task.dueDate)) && task.status !== 'done';

  return (
    <div
      ref={drag}
      className={`bg-white rounded-lg p-3 shadow-sm border border-gray-200 cursor-move hover:shadow-md transition-shadow ${
        isDragging ? 'opacity-50 shadow-lg' : ''
      }`}
    >
      {/* Title row with delete button */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <h4 className="text-sm text-gray-900 leading-snug">{task.title}</h4>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(task.id);
          }}
          className="flex-shrink-0 w-5 h-5 flex items-center justify-center rounded-full text-gray-400 hover:bg-red-100 hover:text-red-500 transition-colors"
          title="Delete task"
        >
          <X className="w-3 h-3" />
        </button>
      </div>

      <div className="flex items-center justify-between">
        <Avatar initials={task.assignee.initials} color={task.assignee.color} size="sm" />
        <PriorityBadge priority={task.priority} />
      </div>
      <div className={`flex items-center gap-1 mt-3 text-xs ${isOverdue ? 'text-red-600' : 'text-gray-500'}`}>
        <Calendar className="w-3 h-3" />
        {format(task.dueDate, 'MMM d')}
      </div>
    </div>
  );
}

interface KanbanColumnProps {
  status: Status;
  title: string;
  tasks: Task[];
  onTaskMove: (taskId: string, newStatus: Status) => void;
  onDeleteTask: (taskId: string) => void;
}

function KanbanColumn({ status, title, tasks, onTaskMove, onDeleteTask }: KanbanColumnProps) {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: ITEM_TYPE,
    drop: (item: { id: string; status: Status }) => {
      if (item.status !== status) {
        onTaskMove(item.id, status);
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  return (
    <div className="flex-1 min-w-[280px]">
      <div className="bg-gray-50 rounded-lg p-4 mb-3 flex items-center justify-between">
        <h3 className="text-sm text-gray-700">{title}</h3>
        <span className="bg-gray-200 text-gray-700 text-xs px-2 py-0.5 rounded-full">{tasks.length}</span>
      </div>
      <div
        ref={drop}
        className={`space-y-3 min-h-[500px] p-2 rounded-lg transition-colors ${
          isOver ? 'bg-blue-50 border-2 border-dashed border-blue-300' : ''
        }`}
      >
        {tasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-gray-400">
            <LayoutList className="w-12 h-12 mb-2" />
            <p className="text-sm">No tasks</p>
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard key={task.id} task={task} onMove={onTaskMove} onDelete={onDeleteTask} />
          ))
        )}
      </div>
    </div>
  );
}

export function KanbanView({ tasks, onTaskMove, onDeleteTask }: KanbanViewProps) {
  const columns: { status: Status; title: string }[] = [
    { status: 'todo', title: 'To Do' },
    { status: 'in-progress', title: 'In Progress' },
    { status: 'in-review', title: 'In Review' },
    { status: 'done', title: 'Done' },
  ];

  return (
    <div className="flex gap-4 overflow-x-auto p-6">
      {columns.map((column) => (
        <KanbanColumn
          key={column.status}
          status={column.status}
          title={column.title}
          tasks={tasks.filter((task) => task.status === column.status)}
          onTaskMove={onTaskMove}
          onDeleteTask={onDeleteTask}
        />
      ))}
    </div>
  );
}