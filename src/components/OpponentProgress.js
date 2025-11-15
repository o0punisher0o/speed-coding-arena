// Component to show AI opponent progress
export class OpponentProgress {
    constructor(container) {
        this.container = container;
        this.progress = 0;
    }

    /**
     * Render the opponent progress bar
     */
    render() {
        this.container.innerHTML = `
            <div class="opponent-progress">
                <h3>🤖 AI Opponent Progress</h3>
                <div class="progress-bar">
                    <div class="progress-fill" id="opponentProgressFill" style="width: 0%"></div>
                    <div class="progress-text" id="opponentProgressText">0%</div>
                </div>
            </div>
        `;
    }

    /**
     * Update progress bar
     * @param {number} percentage - Progress percentage (0-100)
     */
    updateProgress(percentage) {
        this.progress = Math.min(100, Math.max(0, percentage));
        
        const fillElement = document.getElementById('opponentProgressFill');
        const textElement = document.getElementById('opponentProgressText');
        
        if (fillElement) {
            fillElement.style.width = `${this.progress}%`;
        }
        
        if (textElement) {
            textElement.textContent = `${Math.round(this.progress)}%`;
        }
    }

    /**
     * Reset progress to 0
     */
    reset() {
        this.updateProgress(0);
    }

    /**
     * Clear the component
     */
    clear() {
        this.container.innerHTML = '';
    }
}
