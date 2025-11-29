# Visual Component Flow Diagram

## Application Startup Flow
```
┌─────────────┐
│   main.ts   │ ← Entry Point
└─────┬───────┘
      │
      ▼
┌─────────────┐
│ AppModule   │ ← Root Module
└─────┬───────┘
      │
      ▼
┌─────────────┐
│AppComponent │ ← Root Component
│             │
│ users[]     │ ← DUMMY_USERS
│ selectedId  │ ← Selected User ID
└─────┬───────┘
      │
      ▼
┌─────────────────────────────────────────────────────────┐
│                    TEMPLATE RENDERING                   │
└─────────────────────────────────────────────────────────┘
```

## Component Tree Structure
```
                    app-root (AppComponent)
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
        ▼                  ▼                  ▼
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│app-header   │    │  users list │    │app-tasks    │
│(Header)     │    │             │    │(Tasks)      │
│             │    │             │    │             │
│ Static      │    │ @for loop   │    │ *ngIf       │
│ Header      │    │             │    │ selectedUser│
└─────────────┘    └─────┬───────┘    └─────┬───────┘
                         │                  │
                         ▼                  ▼
                ┌─────────────┐    ┌─────────────┐
                │app-user     │    │TasksService │
                │(User)       │    │(Injected)   │
                │             │    │             │
                │ @Input user │    │ getUserTasks│
                │ @Input sel  │    │ addTask     │
                │ @Output sel │    │ removeTask  │
                └─────────────┘    └─────────────┘
```

## Data Flow Visualization

### 1. User Selection Flow
```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│UserComponent│───▶│  @Output    │───▶│AppComponent │───▶│selectedUserId│
│  (click)    │    │   select    │    │onSelectedUser│   │   Updated   │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
        │                   │                   │                   │
        ▼                   ▼                   ▼                   ▼
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│  User ID    │    │  Event      │    │  Method     │    │  Property   │
│  Emitted    │    │  Emitted    │    │  Called     │    │  Updated    │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
                                                                    │
                                                                    ▼
                                                           ┌─────────────┐
                                                           │selectedUser │
                                                           │  Computed   │
                                                           │  Property   │
                                                           └─────────────┘
                                                                    │
                                                                    ▼
                                                           ┌─────────────┐
                                                           │TasksComponent│
                                                           │   Renders   │
                                                           └─────────────┘
```

### 2. Task Management Flow
```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│TasksComponent│───▶│TasksService │───▶│getUserTasks │───▶│  Filtered   │
│  (init)     │    │ (injected)  │    │   (userId)  │    │   Tasks     │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
        │                   │                   │                   │
        ▼                   ▼                   ▼                   ▼
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│  Component  │    │  Service    │    │  Method     │    │  Return     │
│  Initialized│    │  Instance   │    │  Called     │    │  Tasks[]    │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
                                                                    │
                                                                    ▼
                                                           ┌─────────────┐
                                                           │TaskComponent│
                                                           │ *ngFor      │
                                                           │  Renders    │
                                                           └─────────────┘
```

### 3. Add Task Flow
```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│TasksComponent│───▶│isAddingTask │───▶│NewTaskComponent│───▶│  Form      │
│  (button)   │    │   = true    │    │   Renders   │    │  Inputs     │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
        │                   │                   │                   │
        ▼                   ▼                   ▼                   ▼
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│  Add Task   │    │  Template   │    │  @Input     │    │  User       │
│  Button     │    │  Condition  │    │  userId     │    │  Inputs     │
│  Clicked    │    │   Renders   │    │  Passed     │    │  Form       │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
                                                                    │
                                                                    ▼
                                                           ┌─────────────┐
                                                           │  onSubmit   │
                                                           │   Method    │
                                                           └─────────────┘
                                                                    │
                                                                    ▼
                                                           ┌─────────────┐
                                                           │TasksService │
                                                           │  addTask    │
                                                           └─────────────┘
                                                                    │
                                                                    ▼
                                                           ┌─────────────┐
                                                           │  Local      │
                                                           │  Storage    │
                                                           └─────────────┘
```

### 4. Delete Task Flow
```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│TaskComponent│───▶│onCompleteTask│───▶│TasksService │───▶│ removeTask  │
│  (button)   │    │   Method    │    │  (injected) │    │   Method    │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
        │                   │                   │                   │
        ▼                   ▼                   ▼                   ▼
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│  Complete   │    │  Task ID    │    │  Service    │    │  Filter     │
│  Button     │    │  Passed     │    │  Instance   │    │  Tasks[]    │
│  Clicked    │    │             │    │             │    │             │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
                                                                    │
                                                                    ▼
                                                           ┌─────────────┐
                                                           │  Local      │
                                                           │  Storage    │
                                                           │  Updated    │
                                                           └─────────────┘
```

## Service Layer Architecture
```
┌─────────────────────────────────────────────────────────────────┐
│                        TasksService                             │
│                     (providedIn: 'root')                       │
├─────────────────────────────────────────────────────────────────┤
│  Private Properties:                                            │
│  ├── tasks: Task[] (initialized with static data)              │
│  └── localStorage persistence                                   │
│                                                                 │
│  Public Methods:                                                │
│  ├── getUserTasks(userId: string): Task[]                      │
│  ├── addTask(taskData: NewTaskData, userId: string): void      │
│  ├── removeTask(id: string): void                              │
│  └── private saveTasks(): void                                 │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Data Flow Pattern                           │
└─────────────────────────────────────────────────────────────────┘
     Component Request → Service Method → Local Storage → Return Result
```

## Module Dependencies
```
┌─────────────┐
│  AppModule  │ ← Root Module
│             │
│ Declarations│
│ ├─AppComponent
│ ├─HeaderComponent
│ └─UserComponent
│
│ Imports     │
│ ├─BrowserModule
│ ├─SharedModule
│ └─TasksModule
└─────┬───────┘
      │
      ├─────────────┐
      ▼             ▼
┌─────────────┐ ┌─────────────┐
│SharedModule │ │TasksModule  │
│             │ │             │
│ Declarations│ │ Declarations│
│ └─CardComponent│ ├─TasksComponent
│             │ ├─TaskComponent
│ Exports     │ ├─NewTaskComponent
│ └─CardComponent│             │
└─────────────┘ └─────────────┘
```

## Key Communication Patterns

### 1. Parent-Child Communication
```
Parent Component          Child Component
     │                         │
     │ @Input [data]          │ @Input() data
     │                         │
     │ @Output (event)        │ @Output() event
     │                         │
     │ Event Binding          │ EventEmitter.emit()
```

### 2. Service-Based Communication
```
Component A              Service              Component B
     │                      │                      │
     │ inject(Service)      │                      │
     │                      │                      │
     │ service.method()     │                      │
     │                      │                      │
     │                      │ inject(Service)      │
     │                      │                      │
     │                      │ service.method()     │
```

### 3. Event-Driven Flow
```
User Action → Component Event → Parent Handler → State Update → UI Re-render
```

This visual representation shows how your Angular application flows from the initial bootstrap through user interactions and data management, with clear separation of concerns between components, services, and modules. 