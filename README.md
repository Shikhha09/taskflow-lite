# TaskFlow Lite

**Tagline:** Your client-side task management solution

## Overview

TaskFlow Lite is a fully functional task manager application built with vanilla JavaScript that runs entirely in the browser. The application implements core CRUD (Create, Read, Update, Delete) operations with data persistence using localStorage. It focuses on clean DOM manipulation, robust event handling, and user-friendly validation.

## Features

### Core Functionality
- ✅ **Create Tasks** - Add new tasks with auto-generated IDs
- ✅ **Read Tasks** - Display tasks with completion status
- ✅ **Update Tasks** - Toggle task completion status
- ✅ **Delete Tasks** - Remove tasks permanently with confirmation
- ✅ **Data Persistence** - Save/load tasks to/from localStorage
- ✅ **Task Filtering** - Filter by All/Active/Completed
- ✅ **Task Statistics** - View total, active, and completed task counts
- ✅ **Form Validation** - Real-time input validation with error messages
- ✅ **Empty State** - Friendly message when no tasks exist
- ✅ **Responsive Design** - Works on mobile and desktop

### Technical Features
- Clean DOM manipulation with efficient re-rendering
- Event delegation for dynamic elements
- XSS prevention with HTML escaping
- Accessibility support (ARIA labels, keyboard navigation)
- Modern ES6+ JavaScript (modules)
- Modular code architecture (MVC-like pattern)

## Project Structure

```
taskflow-lite/
├── index.html              # Main application interface
├── styles/
│   ├── main.css           # Core styling
│   └── utilities.css      # Helper utility classes
├── app.js                 # Application logic (entry point)
├── modules/
│   ├── storage.js         # localStorage abstraction
│   ├── render.js          # DOM rendering functions
│   └── validation.js      # Form validation logic
└── README.md              # Project documentation
```

## Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No server or build tools required - runs entirely in the browser!

### Installation & Usage

#### Method 1: Using Node.js (Recommended)

1. **Navigate to the project directory:**
   ```bash
   cd taskflow-lite
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```
   This will automatically open your browser at `http://localhost:8080`

3. **For development with no cache (auto-reload):**
   ```bash
   npm run dev
   ```

4. **Alternative server (using serve package):**
   ```bash
   npm run serve
   ```
   Opens at `http://localhost:3000`

#### Method 2: Using Python HTTP Server

If you have Python installed:

```bash
# Python 3
cd taskflow-lite
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

#### Method 3: Using VS Code Live Server

1. Open the `taskflow-lite` folder in VS Code
2. Install "Live Server" extension if not already installed
3. Right-click on `index.html` → "Open with Live Server"

#### Method 4: Direct Browser Opening

Simply double-click `index.html` to open in your browser.
**Note:** Some features may work better with a local server due to browser security policies.

### Using the Application

Once the application is running:
- Add tasks using the input field
- Click checkboxes to mark tasks as complete
- Use filter buttons to view All/Active/Completed tasks
- Click delete button (🗑️) to remove tasks

## Usage Guide

### Adding Tasks
1. Type your task in the input field
2. Click "Add Task" or press Enter
3. Task will appear in the list immediately

### Completing Tasks
1. Click the checkbox next to a task
2. Task will be marked as completed (strikethrough)
3. Statistics will update automatically

### Filtering Tasks
- **All**: Shows all tasks (default)
- **Active**: Shows only incomplete tasks
- **Completed**: Shows only completed tasks

### Deleting Tasks
1. Click the delete button (🗑️) on any task
2. Confirm deletion in the popup dialog
3. Task will be removed permanently

### Keyboard Shortcuts
- **Enter**: Submit task form
- **Ctrl/Cmd + K**: Focus task input field
- **Escape**: Clear input field when focused

## Data Structure

Tasks are stored as JavaScript objects:

```javascript
{
    id: 1700000000000,              // Unique timestamp ID
    text: "Learn JavaScript",       // Task description
    completed: false,               // Completion status
    createdAt: "2024-01-01T00:00:00.000Z"  // ISO timestamp
}
```

## Technical Details

### Modules

#### storage.js
Handles all localStorage operations:
- `saveTasks(tasks)` - Save tasks array to localStorage
- `loadTasks()` - Load tasks array from localStorage
- `clearTasks()` - Clear all tasks from localStorage

#### render.js
Manages DOM rendering:
- `renderTaskList(element, tasks)` - Render tasks to DOM
- `updateTaskStats(tasks)` - Update statistics display
- `updateFilterButtons(filter)` - Update active filter button
- `filterTasks(tasks, filter)` - Filter tasks by status

#### validation.js
Provides validation utilities:
- `validateTaskInput(input)` - Validate task text input
- `escapeHTML(str)` - Prevent XSS attacks
- `showError(element, message)` - Display error messages
- `hideError(element)` - Hide error messages

### Browser Storage

Tasks are automatically saved to `localStorage` with the key `'tasks'`. Data persists across browser sessions and page refreshes.

### Performance

The application is optimized for performance:
- Efficient DOM updates (only re-render when needed)
- Event delegation for dynamic elements
- Minimal reflows and repaints

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Accessibility

- ARIA labels on interactive elements
- Keyboard navigation support
- Screen reader compatible
- Semantic HTML structure
- Focus management

## Future Enhancements

Possible features for future versions:
- [ ] Task editing functionality
- [ ] Task priorities
- [ ] Due dates
- [ ] Task categories/tags
- [ ] Undo/Redo functionality
- [ ] Task search
- [ ] Dark mode theme
- [ ] Export/Import tasks (JSON)
- [ ] Task drag-and-drop reordering

## Development Notes

### Code Architecture

The application follows an MVC-like pattern:
- **Model**: Task data structure and storage
- **View**: DOM rendering (render.js)
- **Controller**: Event handling and business logic (app.js)

### Best Practices Implemented

- ✅ Separation of concerns (modular code)
- ✅ DRY principle (Don't Repeat Yourself)
- ✅ XSS prevention (HTML escaping)
- ✅ Error handling
- ✅ Accessibility considerations
- ✅ Responsive design
- ✅ Clean code structure

## License

This project is open source and available for educational purposes.

## Author

Built as part of TaskFlow project series - demonstrating vanilla JavaScript mastery and modern web development practices.

