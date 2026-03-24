import { X } from 'lucide-react';
import type { Filters, Priority, Status, User } from '../types';

interface FilterBarProps {
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
  availableAssignees: User[];
}

export function FilterBar({ filters, onFiltersChange, availableAssignees }: FilterBarProps) {
  const hasActiveFilters =
    filters.statuses.length > 0 ||
    filters.priorities.length > 0 ||
    filters.assignees.length > 0 ||
    filters.dueDateFrom ||
    filters.dueDateTo;

  const clearAllFilters = () => {
    onFiltersChange({
      statuses: [],
      priorities: [],
      assignees: [],
      dueDateFrom: undefined,
      dueDateTo: undefined,
    });
  };

  const toggleStatus = (status: Status) => {
    const newStatuses = filters.statuses.includes(status)
      ? filters.statuses.filter((s) => s !== status)
      : [...filters.statuses, status];
    onFiltersChange({ ...filters, statuses: newStatuses });
  };

  const togglePriority = (priority: Priority) => {
    const newPriorities = filters.priorities.includes(priority)
      ? filters.priorities.filter((p) => p !== priority)
      : [...filters.priorities, priority];
    onFiltersChange({ ...filters, priorities: newPriorities });
  };

  const toggleAssignee = (assigneeId: string) => {
    const newAssignees = filters.assignees.includes(assigneeId)
      ? filters.assignees.filter((a) => a !== assigneeId)
      : [...filters.assignees, assigneeId];
    onFiltersChange({ ...filters, assignees: newAssignees });
  };

  const statuses: { value: Status; label: string }[] = [
    { value: 'todo', label: 'To Do' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'in-review', label: 'In Review' },
    { value: 'done', label: 'Done' },
  ];

  const priorities: { value: Priority; label: string }[] = [
    { value: 'high', label: 'High' },
    { value: 'medium', label: 'Medium' },
    { value: 'low', label: 'Low' },
  ];

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center gap-4 flex-wrap">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Status:</span>
          <div className="flex gap-2">
            {statuses.map((status) => (
              <button
                key={status.value}
                onClick={() => toggleStatus(status.value)}
                className={`px-3 py-1.5 text-xs rounded border transition-colors ${
                  filters.statuses.includes(status.value)
                    ? 'bg-blue-500 text-white border-blue-500'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-blue-500'
                }`}
              >
                {status.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Priority:</span>
          <div className="flex gap-2">
            {priorities.map((priority) => (
              <button
                key={priority.value}
                onClick={() => togglePriority(priority.value)}
                className={`px-3 py-1.5 text-xs rounded border transition-colors ${
                  filters.priorities.includes(priority.value)
                    ? 'bg-blue-500 text-white border-blue-500'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-blue-500'
                }`}
              >
                {priority.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Assignee:</span>
          <div className="flex gap-2">
            {availableAssignees.map((assignee) => (
              <button
                key={assignee.id}
                onClick={() => toggleAssignee(assignee.id)}
                className={`px-3 py-1.5 text-xs rounded border transition-colors ${
                  filters.assignees.includes(assignee.id)
                    ? 'bg-blue-500 text-white border-blue-500'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-blue-500'
                }`}
              >
                {assignee.name}
              </button>
            ))}
          </div>
        </div>

        {hasActiveFilters && (
          <button
            onClick={clearAllFilters}
            className="ml-auto flex items-center gap-1 px-3 py-1.5 text-xs text-red-600 hover:text-red-700 border border-red-200 rounded hover:bg-red-50 transition-colors"
          >
            <X className="w-3 h-3" />
            Clear All Filters
          </button>
        )}
      </div>
    </div>
  );
}
