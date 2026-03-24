import { useState } from 'react';
import type { Priority, User } from '../types';

interface Props {
  onAdd: (text: string, assigneeId: string, priority: Priority, dueDate: Date) => void;
  availableUsers: User[];
}

export function TodoInput({ onAdd, availableUsers }: Props) {
  const [title, setTitle] = useState('');
  const [assigneeId, setAssigneeId] = useState(availableUsers[0]?.id || '');
  const [priority, setPriority] = useState<Priority>('medium');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = () => {
    if (!title.trim() || !dueDate) return;
    onAdd(title.trim(), assigneeId, priority, new Date(dueDate));
    setTitle('');
    setAssigneeId(availableUsers[0]?.id || '');
    setPriority('medium');
    setDueDate('');
  };

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex flex-wrap gap-3 items-end">
        {/* Task Title */}
        <div className="flex-1 min-w-[200px]">
          <label className="block text-xs text-gray-500 mb-1">Task Title</label>
          <input
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Add a new task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          />
        </div>

        {/* Assignee */}
        <div className="min-w-[150px]">
          <label className="block text-xs text-gray-500 mb-1">Assignee</label>
          <select
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={assigneeId}
            onChange={(e) => setAssigneeId(e.target.value)}
          >
            {availableUsers.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name}
              </option>
            ))}
          </select>
        </div>

        {/* Priority */}
        <div className="min-w-[130px]">
          <label className="block text-xs text-gray-500 mb-1">Priority</label>
          <select
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
          >
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>

        {/* Due Date */}
        <div className="min-w-[150px]">
          <label className="block text-xs text-gray-500 mb-1">Due Date</label>
          <input
            type="date"
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>

        {/* Add Button */}
        <button
          onClick={handleSubmit}
          disabled={!title.trim() || !dueDate}
          className="bg-blue-600 text-white px-5 py-2 rounded-md text-sm hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Add Task
        </button>
      </div>
    </div>
  );
}