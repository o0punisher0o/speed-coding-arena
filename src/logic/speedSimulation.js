// AI opponent speed simulation
export class SpeedSimulation {
    constructor() {
        this.difficulties = {
            easy: {wpm: 30, errorRate: 0.20},      // 30 words per minute, 20% error rate
            normal: {wpm: 50, errorRate: 0.10},    // 50 wpm, 10% error rate
            hard: {wpm: 70, errorRate: 0.05}       // 70 wpm, 5% error rate
        };
        
        this.currentDifficulty = 'normal';
        this.progress = 0;
        this.isRunning = false;
        this.intervalId = null;
    }

    /**
     * Start AI opponent simulation
     * @param {string} codeText - The code to type
     * @param {string} difficulty - 'easy', 'normal', 'hard'
     * @param {Function} onProgress - Callback for progress updates
     * @param {Function} onComplete - Callback when AI finishes
     */
    start(codeText, difficulty = 'normal', onProgress, onComplete) {
        this.currentDifficulty = difficulty;
        this.progress = 0;
        this.isRunning = true;
        
        const config = this.difficulties[difficulty] || this.difficulties.normal;
        const totalChars = codeText.length;
        
        // Calculate typing speed: WPM to characters per second
        // Average word = 5 characters, so WPM * 5 / 60 = chars per second
        const charsPerSecond = (config.wpm * 5) / 60;
        
        // Add some randomness to make it more realistic (±20%)
        const randomFactor = 0.8 + Math.random() * 0.4;
        const actualCharsPerSecond = charsPerSecond * randomFactor;
        
        // Update interval in milliseconds
        const updateInterval = 100; // Update every 100ms
        const charsPerUpdate = (actualCharsPerSecond * updateInterval) / 1000;
        
        this.intervalId = setInterval(() => {
            if (!this.isRunning) {
                clearInterval(this.intervalId);
                return;
            }
            
            // Increment progress with slight randomness
            const increment = charsPerUpdate * (0.9 + Math.random() * 0.2);
            this.progress += increment;
            
            // Ensure progress doesn't exceed 100%
            if (this.progress >= totalChars) {
                this.progress = totalChars;
                this.isRunning = false;
                clearInterval(this.intervalId);
                
                if (onComplete) {
                    onComplete();
                }
            }
            
            // Call progress callback
            if (onProgress) {
                const percentage = (this.progress / totalChars) * 100;
                onProgress(percentage, this.progress);
            }
        }, updateInterval);
    }

    /**
     * Stop the AI simulation
     */
    stop() {
        this.isRunning = false;
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
    }

    /**
     * Get current progress percentage
     * @param {number} totalChars - Total characters in code
     * @returns {number} - Progress percentage (0-100)
     */
    getProgress(totalChars) {
        return (this.progress / totalChars) * 100;
    }

    /**
     * Reset simulation
     */
    reset() {
        this.stop();
        this.progress = 0;
    }

    /**
     * Set difficulty level
     * @param {string} difficulty - 'easy', 'medium', 'hard'
     */
    setDifficulty(difficulty) {
        if (this.difficulties[difficulty]) {
            this.currentDifficulty = difficulty;
        }
    }
}
