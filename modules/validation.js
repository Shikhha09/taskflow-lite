/**
 * Validation Module
 * Handles form validation and input sanitization
 */

/**
 * Escape HTML to prevent XSS attacks
 * @param {string} str - String to escape
 * @returns {string} Escaped string
 */
export function escapeHTML(str) {
    if (typeof str !== 'string') return '';
    
    return str.replace(/[&<>"']/g, tag => {
        const entities = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        };
        return entities[tag] || tag;
    });
}

/**
 * Validate task input
 * @param {string} input - Task text input
 * @returns {Object} Validation result with isValid and error message
 */
export function validateTaskInput(input) {
    const trimmed = input.trim();
    
    if (!trimmed) {
        return {
            isValid: false,
            error: 'Task cannot be empty. Please enter a task.'
        };
    }
    
    if (trimmed.length < 2) {
        return {
            isValid: false,
            error: 'Task must be at least 2 characters long.'
        };
    }
    
    if (trimmed.length > 200) {
        return {
            isValid: false,
            error: 'Task cannot exceed 200 characters.'
        };
    }
    
    return {
        isValid: true,
        error: ''
    };
}

/**
 * Show error message in the UI
 * @param {HTMLElement} errorElement - Error message container element
 * @param {string} message - Error message to display
 */
export function showError(errorElement, message) {
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
        errorElement.setAttribute('aria-live', 'polite');
    }
}

/**
 * Hide error message in the UI
 * @param {HTMLElement} errorElement - Error message container element
 */
export function hideError(errorElement) {
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.classList.remove('show');
        errorElement.removeAttribute('aria-live');
    }
}

