/**
 * Render Module
 * Handles DOM rendering and updates
 */

import { escapeHTML } from './validation.js';

/**
 * Render the task list
 * @param {HTMLElement} taskListElement - The UL element to render tasks into
 * @param {Array} tasks - Array of task objects
 */
export function renderTaskList(taskListElement, tasks) {
    if (!taskListElement) return;
    
    // Clear existing content
    taskListElement.innerHTML = '';
    
    // Show empty state if no tasks
    if (tasks.length === 0) {
        taskListElement.innerHTML = `
            <li class="empty-state">
                <div class="empty-state-icon">📝</div>
                <p class="empty-state-text">No tasks yet. Add your first task to get started!</p>
            </li>
        `;
        return;
    }
    
    // Render each task
    tasks.forEach(task => {
        const taskElement = document.createElement('li');
        taskElement.className = `task ${task.completed ? 'completed' : ''}`;
        taskElement.dataset.id = task.id;
        taskElement.setAttribute('role', 'listitem');
        
        taskElement.innerHTML = `
            <label class="task-label">
                <input 
                    type="checkbox" 
                    class="task-checkbox" 
                    ${task.completed ? 'checked' : ''}
                    aria-label="Mark task as ${task.completed ? 'incomplete' : 'complete'}"
                >
                <span class="task-text">${escapeHTML(task.text)}</span>
            </label>
            <div class="task-actions">
                <button 
                    class="task-btn delete-btn" 
                    aria-label="Delete task: ${escapeHTML(task.text)}"
                    title="Delete task"
                >
                    🗑️
                </button>
            </div>
        `;
        
        taskListElement.appendChild(taskElement);
    });
}

/**
 * Update task statistics
 * @param {Array} tasks - Array of all tasks
 */
export function updateTaskStats(tasks) {
    const totalCount = document.getElementById('total-count');
    const activeCount = document.getElementById('active-count');
    const completedCount = document.getElementById('completed-count');
    
    if (totalCount) totalCount.textContent = tasks.length;
    
    const activeTasks = tasks.filter(task => !task.completed);
    const completedTasks = tasks.filter(task => task.completed);
    
    if (activeCount) activeCount.textContent = activeTasks.length;
    if (completedCount) completedCount.textContent = completedTasks.length;
}

/**
 * Update filter button states
 * @param {string} activeFilter - Currently active filter ('all', 'active', 'completed')
 */
export function updateFilterButtons(activeFilter) {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        if (btn.dataset.filter === activeFilter) {
            btn.classList.add('active');
            btn.setAttribute('aria-pressed', 'true');
        } else {
            btn.classList.remove('active');
            btn.setAttribute('aria-pressed', 'false');
        }
    });
}

/**
 * Filter tasks based on current filter
 * @param {Array} tasks - Array of all tasks
 * @param {string} filter - Filter type ('all', 'active', 'completed')
 * @returns {Array} Filtered tasks
 */
export function filterTasks(tasks, filter) {
    switch (filter) {
        case 'active':
            return tasks.filter(task => !task.completed);
        case 'completed':
            return tasks.filter(task => task.completed);
        case 'all':
        default:
            return tasks;
    }
}

