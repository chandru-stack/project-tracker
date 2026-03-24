import { useState, useMemo } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { Navbar } from './components/Navbar';
import { FilterBar } from './components/FilterBar';
import { KanbanView } from './components/KanbanView';
import { ListView } from './components/ListView';
import { TimelineView } from './components/TimelineView';
import type { Task, ViewType, Status, Filters, User, Priority } from './types';
import { addDays, subDays } from 'date-fns';
import { TodoInput } from './components/TodoInput';

const COLORS = ['#3498db', '#e74c3c', '#f39c12', '#2ecc71', '#9b59b6', '#1abc9c'];

const users: User[] = [
  { id: '1', name: 'Alice Johnson', initials: 'AJ', color: COLORS[0] },
  { id: '2', name: 'Bob Smith', initials: 'BS', color: COLORS[1] },
  { id: '3', name: 'Carol Davis', initials: 'CD', color: COLORS[2] },
  { id: '4', name: 'David Wilson', initials: 'DW', color: COLORS[3] },
];

const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Design new landing page',
    assignee: users[0],
    priority: 'high',
    status: 'in-progress',
    dueDate: addDays(new Date(), 2),
    startDate: subDays(new Date(), 3),
  },
  {
    id: '2',
    title: 'Fix authentication bug',
    assignee: users[1],
    priority: 'high',
    status: 'in-review',
    dueDate: addDays(new Date(), 1),
    startDate: subDays(new Date(), 2),
  },
  {
    id: '3',
    title: 'Update documentation',
    assignee: users[2],
    priority: 'low',
    status: 'todo',
    dueDate: addDays(new Date(), 7),
    startDate: addDays(new Date(), 2),
  },
  {
    id: '4',
    title: 'Implement dark mode',
    assignee: users[0],
    priority: 'medium',
    status: 'todo',
    dueDate: addDays(new Date(), 5),
    startDate: addDays(new Date(), 1),
  },
  {
    id: '5',
    title: 'Refactor API endpoints',
    assignee: users[3],
    priority: 'medium',
    status: 'in-progress',
    dueDate: addDays(new Date(), 3),
    startDate: subDays(new Date(), 1),
  },
  {
    id: '6',
    title: 'Setup CI/CD pipeline',
    assignee: users[1],
    priority: 'high',
    status: 'in-review',
    dueDate: subDays(new Date(), 1),
    startDate: subDays(new Date(), 5),
  },
  {
    id: '7',
    title: 'Add unit tests',
    assignee: users[2],
    priority: 'medium',
    status: 'done',
    dueDate: subDays(new Date(), 2),
    startDate: subDays(new Date(), 7),
  },
  {
    id: '8',
    title: 'Optimize database queries',
    assignee: users[3],
    priority: 'low',
    status: 'todo',
    dueDate: addDays(new Date(), 10),
    startDate: addDays(new Date(), 4),
  },
  {
    id: '9',
    title: 'Design mobile app mockups',
    assignee: users[0],
    priority: 'high',
    status: 'in-progress',
    dueDate: addDays(new Date(), 4),
    startDate: new Date(),
  },
  {
    id: '10',
    title: 'Review pull requests',
    assignee: users[1],
    priority: 'medium',
    status: 'done',
    dueDate: subDays(new Date(), 3),
    startDate: subDays(new Date(), 8),
  },
  {
    id: '11',
    title: 'Update dependencies',
    assignee: users[2],
    priority: 'low',
    status: 'todo',
    dueDate: addDays(new Date(), 14),
    startDate: addDays(new Date(), 8),
  },
  {
    id: '12',
    title: 'Performance optimization',
    assignee: users[3],
    priority: 'high',
    status: 'in-review',
    dueDate: addDays(new Date(), 2),
    startDate: subDays(new Date(), 4),
  },
];

const activeViewers: User[] = [
  { id: '5', name: 'Emma Brown', initials: 'EB', color: COLORS[4] },
  { id: '6', name: 'Frank Miller', initials: 'FM', color: COLORS[5] },
  users[0],
];

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('kanban');
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [filters, setFilters] = useState<Filters>({
    statuses: [],
    priorities: [],
    assignees: [],
  });

  const handleAddTodo = (
    text: string,
    assigneeId: string,
    priority: Priority,
    dueDate: Date
  ) => {
    const assignee = users.find((u) => u.id === assigneeId) || users[0];
    const newTask: Task = {
      id: Date.now().toString(),
      title: text,
      assignee,
      priority,
      status: 'todo',
      dueDate,
    };
    setTasks((prev) => [...prev, newTask]);
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      if (filters.statuses.length > 0 && !filters.statuses.includes(task.status)) {
        return false;
      }
      if (filters.priorities.length > 0 && !filters.priorities.includes(task.priority)) {
        return false;
      }
      if (filters.assignees.length > 0 && !filters.assignees.includes(task.assignee.id)) {
        return false;
      }
      if (filters.dueDateFrom && task.dueDate < filters.dueDateFrom) {
        return false;
      }
      if (filters.dueDateTo && task.dueDate > filters.dueDateTo) {
        return false;
      }
      return true;
    });
  }, [tasks, filters]);

  const handleTaskMove = (taskId: string, newStatus: Status) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) => (task.id === taskId ? { ...task, status: newStatus } : task))
    );
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="min-h-screen bg-gray-100">
        <Navbar currentView={currentView} onViewChange={setCurrentView} activeUsers={activeViewers} />
        <FilterBar filters={filters} onFiltersChange={setFilters} availableAssignees={users} />
        <TodoInput onAdd={handleAddTodo} availableUsers={users} />

        {currentView === 'kanban' && (
          <KanbanView tasks={filteredTasks} onTaskMove={handleTaskMove} onDeleteTask={handleDeleteTask} />
        )}
        {currentView === 'list' && (
          <ListView tasks={filteredTasks} onStatusChange={handleTaskMove} onDeleteTask={handleDeleteTask} />
        )}
        {currentView === 'timeline' && <TimelineView tasks={filteredTasks} />}
      </div>
    </DndProvider>
  );
}