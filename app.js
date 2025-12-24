/**
 * TaskFlow Lite - Main Application Entry Point
 * Client-side task management application
 */

import { loadTasks, saveTasks } from './modules/storage.js';
import { validateTaskInput, showError, hideError, escapeHTML } from './modules/validation.js';
import { renderTaskList, updateTaskStats, updateFilterButtons, filterTasks } from './modules/render.js';

// Application State
let tasks = loadTasks();
let currentFilter = 'all';

// DOM Elements
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const errorMessage = document.getElementById('error-message');

/**
 * Create a new task object
 * @param {string} text - Task text content
 * @returns {Object} Task object
 */
function createTask(text) {
    return {
        id: Date.now(),
        text: text.trim(),
        completed: false,
        createdAt: new Date().toISOString()
    };
}

/**
 * Initialize the application
 */
function init() {
    // Render initial task list
    renderFilteredTasks();
    updateTaskStats(tasks);
    updateFilterButtons(currentFilter);
    
    // Set up event listeners
    setupEventListeners();
}

/**
 * Set up all event listeners
 */
function setupEventListeners() {
    // Form submission
    if (taskForm) {
        taskForm.addEventListener('submit', handleFormSubmit);
    }
    
    // Real-time input validation
    if (taskInput) {
        taskInput.addEventListener('input', handleInputChange);
        taskInput.addEventListener('focus', () => hideError(errorMessage));
    }
    
    // Task list interactions (event delegation)
    if (taskList) {
        taskList.addEventListener('click', handleTaskListClick);
        taskList.addEventListener('change', handleTaskListChange);
    }
    
    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', handleFilterClick);
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', handleKeyboardShortcuts);
}

/**
 * Handle form submission
 * @param {Event} e - Submit event
 */
function handleFormSubmit(e) {
    e.preventDefault();
    
    const inputValue = taskInput.value;
    const validation = validateTaskInput(inputValue);
    
    if (!validation.isValid) {
        showError(errorMessage, validation.error);
        taskInput.focus();
        return;
    }
    
    // Create and add new task
    const newTask = createTask(inputValue);
    tasks.push(newTask);
    saveTasks(tasks);
    
    // Update UI
    renderFilteredTasks();
    updateTaskStats(tasks);
    
    // Clear input and hide errors
    taskInput.value = '';
    hideError(errorMessage);
    taskInput.focus();
}

/**
 * Handle input change for real-time validation
 */
function handleInputChange() {
    hideError(errorMessage);
}

/**
 * Handle clicks on task list (delete button, etc.)
 * @param {Event} e - Click event
 */
function handleTaskListClick(e) {
    const taskElement = e.target.closest('.task');
    if (!taskElement) return;
    
    const taskId = Number(taskElement.dataset.id);
    
    // Handle delete button
    if (e.target.classList.contains('delete-btn') || e.target.closest('.delete-btn')) {
        handleDeleteTask(taskId);
    }
}

/**
 * Handle changes in task list (checkbox changes)
 * @param {Event} e - Change event
 */
function handleTaskListChange(e) {
    if (e.target.type === 'checkbox') {
        const taskElement = e.target.closest('.task');
        if (!taskElement) return;
        
        const taskId = Number(taskElement.dataset.id);
        handleToggleTask(taskId, e.target.checked);
    }
}

/**
 * Handle task deletion
 * @param {number} taskId - ID of task to delete
 */
function handleDeleteTask(taskId) {
    const taskIndex = tasks.findIndex(t => t.id === taskId);
    if (taskIndex === -1) return;
    
    // Confirm deletion for better UX
    const task = tasks[taskIndex];
    if (confirm(`Are you sure you want to delete "${escapeHTML(task.text)}"?`)) {
        tasks.splice(taskIndex, 1);
        saveTasks(tasks);
        renderFilteredTasks();
        updateTaskStats(tasks);
    }
}

/**
 * Handle task completion toggle
 * @param {number} taskId - ID of task to toggle
 * @param {boolean} completed - New completion status
 */
function handleToggleTask(taskId, completed) {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        task.completed = completed;
        saveTasks(tasks);
        renderFilteredTasks();
        updateTaskStats(tasks);
    }
}

/**
 * Handle filter button clicks
 * @param {Event} e - Click event
 */
function handleFilterClick(e) {
    const filter = e.currentTarget.dataset.filter;
    if (filter) {
        currentFilter = filter;
        updateFilterButtons(currentFilter);
        renderFilteredTasks();
    }
}

/**
 * Render tasks based on current filter
 */
function renderFilteredTasks() {
    const filteredTasks = filterTasks(tasks, currentFilter);
    renderTaskList(taskList, filteredTasks);
}

/**
 * Handle keyboard shortcuts
 * @param {Event} e - Keyboard event
 */
function handleKeyboardShortcuts(e) {
    // Focus input with Ctrl/Cmd + K
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (taskInput) taskInput.focus();
    }
    
    // Clear input with Escape
    if (e.key === 'Escape' && document.activeElement === taskInput) {
        taskInput.value = '';
        hideError(errorMessage);
    }
}

// Initialize application when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

