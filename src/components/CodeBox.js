// Component to display the code that needs to be typed
export class CodeBox {
    constructor(container) {
        this.container = container;
        this.codeText = '';
        this.comparison = [];
    }

    /**
     * Render the code box
     * @param {string} code - Code to display
     * @param {string} language - Programming language
     */
    render(code, language = 'javascript') {
        this.codeText = code;
        
        this.container.innerHTML = `
            <div class="code-box">
                <h3>Type this code (${language}):</h3>
                <div class="code-display" id="codeDisplay"></div>
            </div>
        `;
        
        this.updateDisplay();
    }

    /**
     * Update display with comparison results
     * @param {Array} comparison - Array of character comparison objects
     */
    updateComparison(comparison) {
        this.comparison = comparison;
        this.updateDisplay();
    }

    /**
     * Update the visual display of code with highlighting
     */
    updateDisplay() {
        const codeDisplay = document.getElementById('codeDisplay');
        if (!codeDisplay) return;
        
        if (this.comparison.length === 0) {
            // No comparison yet, show plain code
            codeDisplay.innerHTML = this.escapeHtml(this.codeText)
                .split('')
                .map((char, i) => `<span class="char" data-index="${i}">${char === '\n' ? '<br>' : char}</span>`)
                .join('');
        } else {
            // Show code with comparison highlighting
            codeDisplay.innerHTML = this.comparison.map((item, i) => {
                const char = item.char === '\n' ? '<br>' : this.escapeHtml(item.char);
                const statusClass = item.status;
                const currentClass = i === this.comparison.findIndex(c => c.status === 'pending') ? 'current' : '';
                
                return `<span class="char ${statusClass} ${currentClass}" data-index="${i}">${char}</span>`;
            }).join('');
        }
    }

    /**
     * Escape HTML special characters
     * @param {string} text - Text to escape
     * @returns {string} - Escaped text
     */
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    /**
     * Clear the code box
     */
    clear() {
        this.codeText = '';
        this.comparison = [];
        this.container.innerHTML = '';
    }
}
