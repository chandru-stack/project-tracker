# 📋 Project Tracker Dashboard UI

A fully featured **project management dashboard** built with React, TypeScript, and Tailwind CSS. Manage tasks across Kanban, List, and Timeline views with drag-and-drop support, filtering, and full CRUD operations.

---

## ✨ Features

### 📌 Task Management
- **Add Tasks** — Create new tasks with a title, assignee, priority, and due date using the input bar at the top
- **Delete Tasks** — Remove any task by clicking the ✕ button on the task card (Kanban) or row (List view)
- **Move Tasks** — Drag and drop cards between columns in Kanban view, or change status via dropdown in List view

### 👁️ Multiple Views
| View | Description |
|------|-------------|
| **Kanban** | Drag-and-drop board with 4 columns: To Do, In Progress, In Review, Done |
| **List** | Sortable table view with status dropdowns and delete buttons |
| **Timeline** | Gantt-style timeline view showing task start and due dates |

### 🔍 Filtering
Filter tasks by:
- **Status** — To Do, In Progress, In Review, Done
- **Priority** — High, Medium, Low
- **Assignee** — Alice Johnson, Bob Smith, Carol Davis, David Wilson
- **Due Date Range** — From / To date pickers

### 👥 Assignees
Four team members are available to assign tasks to:
- 🔵 Alice Johnson (AJ)
- 🔴 Bob Smith (BS)
- 🟡 Carol Davis (CD)
- 🟢 David Wilson (DW)

---

## 🗂️ Project Structure

```
src/
├── app/
│   ├── App.tsx                  # Root component — state management, routing between views
│   ├── types.ts                 # TypeScript interfaces: Task, User, Filters, Priority, Status
│   └── components/
│       ├── Navbar.tsx           # Top navigation bar with view switcher and active users
│       ├── FilterBar.tsx        # Filter controls for status, priority, assignee, due date
│       ├── TodoInput.tsx        # Add task form: title, assignee, priority, due date
│       ├── KanbanView.tsx       # Drag-and-drop kanban board with task cards
│       ├── ListView.tsx         # Sortable table list view
│       ├── TimelineView.tsx     # Gantt-style timeline view
│       ├── Avatar.tsx           # User avatar with initials and color
│       ├── PriorityBadge.tsx    # Colored badge showing High / Medium / Low
│       └── ui/                  # shadcn/ui base components (button, card, input, etc.)
├── styles/
│   ├── tailwind.css
│   ├── index.css
│   ├── theme.css
│   └── fonts.css
└── main.tsx                     # React entry point
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** v18 or higher
- **npm** or **pnpm**

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/project-tracker-dashboard.git

# 2. Navigate into the project
cd project-tracker-dashboard

# 3. Install dependencies
npm install
# or
pnpm install

# 4. Start the development server
npm run dev
# or
pnpm dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

---

## 🧩 Key Components Explained

### `App.tsx`
The root component. Holds all shared state:
- `tasks` — the full list of all tasks
- `filters` — currently active filter values
- `currentView` — which view is active (kanban / list / timeline)

Key functions:
- `handleAddTodo(title, assigneeId, priority, dueDate)` — creates a new task and adds it to state
- `handleDeleteTask(taskId)` — removes a task by ID
- `handleTaskMove(taskId, newStatus)` — updates a task's status (used for drag-drop and status dropdowns)

---

### `TodoInput.tsx`
The add-task form bar displayed below the filter bar. Contains 4 fields:

| Field | Type | Description |
|-------|------|-------------|
| Task Title | Text input | Name of the task (required) |
| Assignee | Dropdown | Select from the 4 team members |
| Priority | Dropdown | High, Medium, or Low |
| Due Date | Date picker | Required — must be set to enable Add button |

The **Add Task** button is disabled until both title and due date are filled in.

---

### `KanbanView.tsx`
Board layout with 4 columns (To Do / In Progress / In Review / Done).

- Uses **react-dnd** for drag-and-drop between columns
- Each `TaskCard` shows: title, assignee avatar, priority badge, due date
- Overdue tasks show the due date in **red**
- Each card has an ✕ button (top-right) to delete the task

---

### `ListView.tsx`
Table layout showing all tasks in a sortable list.

- Click column headers (**Title**, **Priority**, **Due Date**) to sort ascending/descending
- Change task status directly via the dropdown in each row
- Each row has an ✕ delete button in the last column

---

### `types.ts`
All shared TypeScript types:

```ts
type Priority = 'high' | 'medium' | 'low';
type Status   = 'todo' | 'in-progress' | 'in-review' | 'done';

interface Task {
  id: string;
  title: string;
  assignee: User;
  priority: Priority;
  status: Status;
  dueDate: Date;
  startDate?: Date;
}

interface User {
  id: string;
  name: string;
  initials: string;
  color: string;
}
```


