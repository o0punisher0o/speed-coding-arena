// Component for user input area
export class InputArea {
    constructor(container) {
        this.container = container;
        this.textarea = null;
        this.onInputCallback = null;
    }

    /**
     * Render the input area
     * @param {Function} onInput - Callback when user types
     */
    render(onInput) {
        this.onInputCallback = onInput;
        
        this.container.innerHTML = `
            <div class="input-area">
                <h3>Your Code:</h3>
                <textarea 
                    id="userInput" 
                    placeholder="Start typing here..."
                    spellcheck="false"
                    autocomplete="off"
                    autocorrect="off"
                    autocapitalize="off"
                ></textarea>
            </div>
        `;
        
        this.textarea = document.getElementById('userInput');
        
        // Add input event listener
        this.textarea.addEventListener('input', (e) => {
            if (this.onInputCallback) {
                this.onInputCallback(e.target.value);
            }
        });
        
        // Prevent tab from leaving textarea
        this.textarea.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                e.preventDefault();
                const start = e.target.selectionStart;
                const end = e.target.selectionEnd;
                const value = e.target.value;
                
                // Insert tab character
                e.target.value = value.substring(0, start) + '\t' + value.substring(end);
                e.target.selectionStart = e.target.selectionEnd = start + 1;
                
                // Trigger input event
                if (this.onInputCallback) {
                    this.onInputCallback(e.target.value);
                }
            }
        });
    }

    /**
     * Get current input value
     * @returns {string} - Current text in textarea
     */
    getValue() {
        return this.textarea ? this.textarea.value : '';
    }

    /**
     * Set input value
     * @param {string} value - Text to set
     */
    setValue(value) {
        if (this.textarea) {
            this.textarea.value = value;
        }
    }

    /**
     * Focus the input area
     */
    focus() {
        if (this.textarea) {
            this.textarea.focus();
        }
    }

    /**
     * Disable input
     */
    disable() {
        if (this.textarea) {
            this.textarea.disabled = true;
        }
    }

    /**
     * Enable input
     */
    enable() {
        if (this.textarea) {
            this.textarea.disabled = false;
        }
    }

    /**
     * Clear input
     */
    clear() {
        if (this.textarea) {
            this.textarea.value = '';
        }
    }
}
