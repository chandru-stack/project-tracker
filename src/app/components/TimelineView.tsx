import { useMemo } from 'react';
import type { Task } from '../types';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, differenceInDays, startOfDay } from 'date-fns';

interface TimelineViewProps {
  tasks: Task[];
}

export function TimelineView({ tasks }: TimelineViewProps) {
  const today = new Date();
  const monthStart = startOfMonth(today);
  const monthEnd = endOfMonth(today);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const tasksWithPosition = useMemo(() => {
    return tasks.map((task) => {
      const start = task.startDate || task.dueDate;
      const end = task.dueDate;

      const startOffset = differenceInDays(startOfDay(start), startOfDay(monthStart));
      const duration = task.startDate
        ? differenceInDays(startOfDay(end), startOfDay(start)) + 1
        : 1;

      return {
        ...task,
        startOffset: Math.max(0, startOffset),
        duration: Math.max(1, duration),
      };
    });
  }, [tasks, monthStart]);

  const priorityColors = {
    high: 'bg-red-500',
    medium: 'bg-orange-500',
    low: 'bg-green-500',
  };

  const todayOffset = differenceInDays(startOfDay(today), startOfDay(monthStart));

  return (
    <div className="p-6 overflow-x-auto">
      <div className="min-w-[1200px]">
        <div className="flex items-center gap-2 mb-6">
          <h3 className="text-sm text-gray-700">Timeline - {format(today, 'MMMM yyyy')}</h3>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex gap-1 mb-4 relative">
            {days.map((day, index) => (
              <div
                key={index}
                className={`flex-1 min-w-[30px] text-center ${
                  isSameDay(day, today) ? 'bg-blue-50' : ''
                }`}
              >
                <div className="text-xs text-gray-500">{format(day, 'EEE')}</div>
                <div className={`text-sm ${isSameDay(day, today) ? 'text-blue-600' : 'text-gray-700'}`}>
                  {format(day, 'd')}
                </div>
              </div>
            ))}
            {todayOffset >= 0 && todayOffset < days.length && (
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-red-500 z-10"
                style={{ left: `${(todayOffset / days.length) * 100}%` }}
              >
                <div className="absolute -top-2 -left-2 w-4 h-4 bg-red-500 rounded-full" />
              </div>
            )}
          </div>

          <div className="space-y-3">
            {tasksWithPosition.map((task) => (
              <div key={task.id} className="relative h-10 flex items-center">
                <div className="text-xs text-gray-600 w-48 pr-4 truncate">{task.title}</div>
                <div className="flex-1 relative h-8">
                  <div
                    className={`absolute h-6 rounded ${priorityColors[task.priority]} flex items-center px-2 text-white text-xs shadow-sm hover:shadow-md transition-shadow cursor-pointer`}
                    style={{
                      left: `${(task.startOffset / days.length) * 100}%`,
                      width: `${(task.duration / days.length) * 100}%`,
                      minWidth: '40px',
                    }}
                    title={`${task.title} - ${format(task.dueDate, 'MMM d')}`}
                  >
                    <span className="truncate">{task.assignee.initials}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {tasksWithPosition.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-gray-400">
              <p className="text-sm">No tasks in this month</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
