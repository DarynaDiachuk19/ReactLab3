App
└── TodoList (state: todos)   // Manages the list of all tasks
    ├── AddTodoForm
    │   ├─ props: onAddTodo   // Callback to add a new task to TodoList
    │   └─ state: text        // Local state for input field
    └── TodoItem
        ├─ props: id, text, onDelete // Task data and callback to delete task
        └─ state: completed          // Local state to track if task is done
