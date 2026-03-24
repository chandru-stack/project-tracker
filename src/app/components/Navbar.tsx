import { LayoutGrid, List, Calendar, Users } from 'lucide-react';
import { AvatarGroup } from './Avatar';
import type { ViewType, User } from '../types';

interface NavbarProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
  activeUsers: User[];
}

export function Navbar({ currentView, onViewChange, activeUsers }: NavbarProps) {
  const views: { value: ViewType; label: string; icon: React.ReactNode }[] = [
    { value: 'kanban', label: 'Kanban', icon: <LayoutGrid className="w-4 h-4" /> },
    { value: 'list', label: 'List', icon: <List className="w-4 h-4" /> },
    { value: 'timeline', label: 'Timeline', icon: <Calendar className="w-4 h-4" /> },
  ];

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl text-gray-900">Project Tracker</h1>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            {views.map((view) => (
              <button
                key={view.value}
                onClick={() => onViewChange(view.value)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  currentView === view.value
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {view.icon}
                <span className="text-sm">{view.label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 pl-6 border-l border-gray-200">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Users className="w-4 h-4" />
              <span>{activeUsers.length} viewing</span>
            </div>
            <AvatarGroup users={activeUsers} max={4} />
          </div>
        </div>
      </div>
    </div>
  );
}
