/**
 * Storage Module
 * Handles localStorage operations for task persistence
 */

/**
 * Save tasks to localStorage
 * @param {Array} tasks - Array of task objects
 */
export const saveTasks = (tasks) => {
    try {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    } catch (error) {
        console.error('Error saving tasks to localStorage:', error);
    }
};

/**
 * Load tasks from localStorage
 * @returns {Array} Array of task objects or empty array if none exist
 */
export const loadTasks = () => {
    try {
        const stored = localStorage.getItem('tasks');
        return stored ? JSON.parse(stored) : [];
    } catch (error) {
        console.error('Error loading tasks from localStorage:', error);
        return [];
    }
};

/**
 * Clear all tasks from localStorage
 */
export const clearTasks = () => {
    try {
        localStorage.removeItem('tasks');
    } catch (error) {
        console.error('Error clearing tasks from localStorage:', error);
    }
};

