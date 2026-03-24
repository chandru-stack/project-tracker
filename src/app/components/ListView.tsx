import { useState } from 'react';
import { ChevronUp, ChevronDown, Filter, X } from 'lucide-react';
import { PriorityBadge } from './PriorityBadge';
import type { Task, Status, SortField, SortDirection } from '../types';
import { format, isPast, startOfDay } from 'date-fns';

interface ListViewProps {
  tasks: Task[];
  onStatusChange: (taskId: string, newStatus: Status) => void;
  onDeleteTask: (taskId: string) => void;
}

export function ListView({ tasks, onStatusChange, onDeleteTask }: ListViewProps) {
  const [sortField, setSortField] = useState<SortField>('dueDate');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const sortedTasks = [...tasks].sort((a, b) => {
    let comparison = 0;

    if (sortField === 'title') {
      comparison = a.title.localeCompare(b.title);
    } else if (sortField === 'priority') {
      const priorityOrder = { high: 3, medium: 2, low: 1 };
      comparison = priorityOrder[b.priority] - priorityOrder[a.priority];
    } else if (sortField === 'dueDate') {
      comparison = a.dueDate.getTime() - b.dueDate.getTime();
    }

    return sortDirection === 'asc' ? comparison : -comparison;
  });

  const statusOptions: { value: Status; label: string }[] = [
    { value: 'todo', label: 'To Do' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'in-review', label: 'In Review' },
    { value: 'done', label: 'Done' },
  ];

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ChevronUp className="w-4 h-4 text-gray-300" />;
    return sortDirection === 'asc' ? (
      <ChevronUp className="w-4 h-4 text-blue-500" />
    ) : (
      <ChevronDown className="w-4 h-4 text-blue-500" />
    );
  };

  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-gray-400">
        <Filter className="w-16 h-16 mb-4" />
        <p className="text-lg mb-2">No tasks found</p>
        <p className="text-sm">Try adjusting your filters</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th
                className="px-6 py-3 text-left cursor-pointer hover:bg-gray-100 transition-colors"
                onClick={() => handleSort('title')}
              >
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  Title
                  <SortIcon field="title" />
                </div>
              </th>
              <th
                className="px-6 py-3 text-left cursor-pointer hover:bg-gray-100 transition-colors"
                onClick={() => handleSort('priority')}
              >
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  Priority
                  <SortIcon field="priority" />
                </div>
              </th>
              <th className="px-6 py-3 text-left">
                <div className="flex items-center gap-2 text-xs text-gray-600">Status</div>
              </th>
              <th
                className="px-6 py-3 text-left cursor-pointer hover:bg-gray-100 transition-colors"
                onClick={() => handleSort('dueDate')}
              >
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  Due Date
                  <SortIcon field="dueDate" />
                </div>
              </th>
              <th className="px-6 py-3 text-left">
                <div className="flex items-center gap-2 text-xs text-gray-600">Assignee</div>
              </th>
              <th className="px-6 py-3 text-left">
                <div className="text-xs text-gray-600">Delete</div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {sortedTasks.map((task) => {
              const isOverdue = isPast(startOfDay(task.dueDate)) && task.status !== 'done';
              return (
                <tr key={task.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-900">{task.title}</td>
                  <td className="px-6 py-4">
                    <PriorityBadge priority={task.priority} />
                  </td>
                  <td className="px-6 py-4">
                    <select
                      value={task.status}
                      onChange={(e) => onStatusChange(task.id, e.target.value as Status)}
                      className="text-sm border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {statusOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className={`px-6 py-4 text-sm ${isOverdue ? 'text-red-600' : 'text-gray-600'}`}>
                    {format(task.dueDate, 'MMM d, yyyy')}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{task.assignee.name}</td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => onDeleteTask(task.id)}
                      className="w-7 h-7 flex items-center justify-center rounded-full text-gray-400 hover:bg-red-100 hover:text-red-500 transition-colors"
                      title="Delete task"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}