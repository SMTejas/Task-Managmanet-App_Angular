# Angular Task Management Application - Component Flow Diagram

## Application Overview
This is a task management application built with Angular that allows users to select a user and manage their tasks.

## Component Hierarchy & Flow

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              APPLICATION FLOW                                │
└─────────────────────────────────────────────────────────────────────────────┘

1. APPLICATION BOOTSTRAP
   ┌─────────────────┐
   │   main.ts       │ ← Entry point
   │                 │
   │ bootstrapModule │ → AppModule
   └─────────────────┘
           │
           ▼
   ┌─────────────────┐
   │   AppModule     │ ← Root module
   │                 │
   │ - AppComponent  │
   │ - HeaderComponent│
   │ - UserComponent │
   │ - SharedModule  │
   │ - TasksModule   │
   └─────────────────┘
           │
           ▼
   ┌─────────────────┐
   │ AppComponent    │ ← Root component (app-root)
   │                 │
   │ - users[]       │ ← Loads DUMMY_USERS
   │ - selectedUserId│ ← Tracks selected user
   │ - selectedUser  │ ← Computed property
   └─────────────────┘
           │
           ▼
   ┌─────────────────────────────────────────────────────────────────────────┐
   │                           COMPONENT TREE                                │
   └─────────────────────────────────────────────────────────────────────────┘

   app-root (AppComponent)
   ├── app-header (HeaderComponent)
   │   └── Static header with logo and title
   │
   └── main
       ├── users list
       │   └── app-user (UserComponent) *ngFor
       │       ├── @Input user: User
       │       ├── @Input selected: boolean
       │       └── @Output select: EventEmitter<string>
       │
       └── app-tasks (TasksComponent) *ngIf="selectedUser"
           ├── @Input userId: string
           ├── @Input name: string
           ├── TasksService (injected)
           │
           ├── app-new-task (NewTaskComponent) *ngIf="isAddingTask"
           │   ├── @Input userId: string
           │   ├── @Output cancel: EventEmitter<void>
           │   └── TasksService (injected)
           │
           └── app-task (TaskComponent) *ngFor
               ├── @Input task: Task
               └── TasksService (injected)
                   └── app-card (CardComponent) ← Shared component

┌─────────────────────────────────────────────────────────────────────────────┐
│                           DATA FLOW DIAGRAM                                 │
└─────────────────────────────────────────────────────────────────────────────┘

1. INITIALIZATION FLOW
   ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
   │   main.ts   │───▶│ AppModule   │───▶│AppComponent │
   └─────────────┘    └─────────────┘    └─────────────┘
                              │                   │
                              ▼                   ▼
                     ┌─────────────┐    ┌─────────────┐
                     │DUMMY_USERS  │    │  Template   │
                     │(Static Data)│    │  Rendering  │
                     └─────────────┘    └─────────────┘

2. USER SELECTION FLOW
   ┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
   │UserComponent│───▶│  @Output    │───▶│AppComponent │───▶│selectedUserId│
   │  (click)    │    │   select    │    │onSelectedUser│   │   Updated   │
   └─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
                              │                   │                   │
                              ▼                   ▼                   ▼
                     ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
                     │  selected   │    │selectedUser │    │TasksComponent│
                     │  Property   │    │  Computed   │    │   Renders   │
                     │   Updated   │    │  Property   │    │             │
                     └─────────────┘    └─────────────┘    └─────────────┘

3. TASK MANAGEMENT FLOW
   ┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
   │TasksComponent│───▶│TasksService │───▶│getUserTasks │───▶│  Filtered   │
   │  (init)     │    │ (injected)  │    │   (userId)  │    │   Tasks     │
   └─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
                              │                   │                   │
                              ▼                   ▼                   ▼
                     ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
                     │  Local      │    │  Return     │    │TaskComponent│
                     │  Storage    │    │  Tasks[]    │    │ *ngFor      │
                     │  Check      │    │             │    │             │
                     └─────────────┘    └─────────────┘    └─────────────┘

4. ADD TASK FLOW
   ┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
   │TasksComponent│───▶│isAddingTask │───▶│NewTaskComponent│───▶│  Form      │
   │  (button)   │    │   = true    │    │   Renders   │    │  Inputs     │
   └─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
                              │                   │                   │
                              ▼                   ▼                   ▼
                     ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
                     │  Template   │    │  @Input     │    │  onSubmit   │
                     │  Condition  │    │  userId     │    │   Method    │
                     │   Renders   │    │  Passed     │    │             │
                     └─────────────┘    └─────────────┘    └─────────────┘
                              │                   │                   │
                              ▼                   ▼                   ▼
                     ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
                     │  Form Data  │    │TasksService │    │  addTask    │
                     │  Collected  │    │  (injected) │    │   Method    │
                     │             │    │             │    │             │
                     └─────────────┘    └─────────────┘    └─────────────┘
                              │                   │                   │
                              ▼                   ▼                   ▼
                     ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
                     │  New Task   │    │  Local      │    │  @Output    │
                     │   Created   │    │  Storage    │    │   cancel    │
                     │             │    │  Updated    │    │   Emitted   │
                     └─────────────┘    └─────────────┘    └─────────────┘

5. DELETE TASK FLOW
   ┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
   │TaskComponent│───▶│onCompleteTask│───▶│TasksService │───▶│ removeTask  │
   │  (button)   │    │   Method    │    │  (injected) │    │   Method    │
   └─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
                              │                   │                   │
                              ▼                   ▼                   ▼
                     ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
                     │  Task ID    │    │  Filter     │    │  Local      │
                     │  Passed     │    │  Tasks[]    │    │  Storage    │
                     │             │    │             │    │  Updated    │
                     └─────────────┘    └─────────────┘    └─────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│                           SERVICE LAYER                                     │
└─────────────────────────────────────────────────────────────────────────────┘

TasksService (providedIn: 'root')
├── Private Properties:
│   ├── tasks: Task[] (initialized with static data)
│   └── localStorage persistence
│
├── Public Methods:
│   ├── getUserTasks(userId: string): Task[]
│   ├── addTask(taskData: NewTaskData, userId: string): void
│   ├── removeTask(id: string): void
│   └── private saveTasks(): void
│
└── Data Flow:
    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
    │  Component  │───▶│TasksService │───▶│  Local      │
    │   Request   │    │   Method    │    │  Storage    │
    └─────────────┘    └─────────────┘    └─────────────┘
                              │                   │
                              ▼                   ▼
                     ┌─────────────┐    ┌─────────────┐
                     │  Process    │    │  Persist    │
                     │   Data      │    │   Data      │
                     └─────────────┘    └─────────────┘
                              │
                              ▼
                     ┌─────────────┐
                     │  Return     │
                     │  Result     │
                     └─────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│                           MODULE STRUCTURE                                  │
└─────────────────────────────────────────────────────────────────────────────┘

AppModule (Root Module)
├── Declarations:
│   ├── AppComponent
│   ├── HeaderComponent
│   └── UserComponent
│
├── Imports:
│   ├── BrowserModule
│   ├── SharedModule
│   └── TasksModule
│
└── Bootstrap:
    └── AppComponent

TasksModule (Feature Module)
├── Declarations:
│   ├── TasksComponent
│   ├── TaskComponent
│   └── NewTaskComponent
│
└── Providers:
    └── TasksService

SharedModule (Feature Module)
├── Declarations:
│   └── CardComponent
│
└── Exports:
    └── CardComponent

┌─────────────────────────────────────────────────────────────────────────────┐
│                           KEY FEATURES                                      │
└─────────────────────────────────────────────────────────────────────────────┘

1. Component Communication:
   - Parent-Child: @Input/@Output decorators
   - Service-based: TasksService for data management
   - Event-driven: User selection triggers task display

2. Data Management:
   - Local storage persistence
   - Service-based state management
   - Computed properties for derived data

3. Conditional Rendering:
   - *ngIf for conditional component display
   - *ngFor for list rendering
   - Template-driven forms

4. Dependency Injection:
   - Service injection in components
   - Module-based component organization
   - Root-level service provision

┌─────────────────────────────────────────────────────────────────────────────┐
│                           EXECUTION SEQUENCE                                │
└─────────────────────────────────────────────────────────────────────────────┘

1. Application Bootstrap:
   main.ts → AppModule → AppComponent → Template Rendering

2. Initial Load:
   AppComponent loads DUMMY_USERS → Renders user list → No tasks displayed

3. User Selection:
   User clicks → UserComponent emits event → AppComponent updates selectedUserId → 
   selectedUser computed → TasksComponent renders with user's tasks

4. Task Operations:
   - View: TasksService.getUserTasks() → Filter by userId → Display tasks
   - Add: NewTaskComponent form → TasksService.addTask() → Local storage update
   - Delete: TaskComponent button → TasksService.removeTask() → Local storage update

5. Data Persistence:
   All task operations → TasksService.saveTasks() → localStorage.setItem() 