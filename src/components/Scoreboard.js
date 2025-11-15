// Component to display game statistics
export class Scoreboard {
    constructor(container) {
        this.container = container;
        this.stats = {
            wpm: 0,
            accuracy: 0,
            time: 0,
            errors: 0
        };
    }

    /**
     * Render the scoreboard
     */
    render() {
        this.container.innerHTML = `
            <div class="scoreboard">
                <div class="stat-card">
                    <h4>Speed</h4>
                    <div class="value" id="statWPM">0 WPM</div>
                </div>
                <div class="stat-card">
                    <h4>Accuracy</h4>
                    <div class="value" id="statAccuracy">100%</div>
                </div>
                <div class="stat-card">
                    <h4>Time</h4>
                    <div class="value" id="statTime">0s</div>
                </div>
                <div class="stat-card">
                    <h4>Errors</h4>
                    <div class="value" id="statErrors">0</div>
                </div>
            </div>
        `;
    }

    /**
     * Update statistics display
     * @param {Object} stats - Statistics object
     */
    updateStats(stats) {
        this.stats = { ...this.stats, ...stats };
        
        const wpmElement = document.getElementById('statWPM');
        const accuracyElement = document.getElementById('statAccuracy');
        const timeElement = document.getElementById('statTime');
        const errorsElement = document.getElementById('statErrors');
        
        if (wpmElement) {
            wpmElement.textContent = `${this.stats.wpm || 0} WPM`;
        }
        
        if (accuracyElement) {
            accuracyElement.textContent = `${this.stats.accuracy || 100}%`;
        }
        
        if (timeElement) {
            timeElement.textContent = `${this.stats.time || 0}s`;
        }
        
        if (errorsElement) {
            errorsElement.textContent = `${this.stats.errors || 0}`;
        }
    }

    /**
     * Reset all stats to 0
     */
    reset() {
        this.updateStats({
            wpm: 0,
            accuracy: 100,
            time: 0,
            errors: 0
        });
    }

    /**
     * Clear the scoreboard
     */
    clear() {
        this.container.innerHTML = '';
    }
}
