// Scoring system for accuracy and speed
export class Scoring {
    constructor() {
        this.startTime = null;
        this.endTime = null;
        this.totalChars = 0;
        this.correctChars = 0;
        this.incorrectChars = 0;
        this.errors = [];
    }

    /**
     * Start timing
     */
    startTimer() {
        this.startTime = Date.now();
        this.endTime = null;
    }

    /**
     * Stop timing
     */
    stopTimer() {
        this.endTime = Date.now();
    }

    /**
     * Calculate typing speed in WPM (Words Per Minute)
     * @returns {number} - WPM value
     */
    calculateWPM() {
        if (!this.startTime || !this.endTime) {
            return 0;
        }
        
        const timeInMinutes = (this.endTime - this.startTime) / 60000;
        
        // Average word length is 5 characters
        const words = this.totalChars / 5;
        
        return Math.round(words / timeInMinutes);
    }

    /**
     * Calculate accuracy percentage
     * @returns {number} - Accuracy percentage (0-100)
     */
    calculateAccuracy() {
        if (this.totalChars === 0) {
            return 100;
        }
        
        return Math.round((this.correctChars / this.totalChars) * 100);
    }

    /**
     * Compare user input with target code character by character
     * @param {string} userInput - What user typed
     * @param {string} targetCode - Correct code
     * @returns {Object} - Detailed comparison result
     */
    compareText(userInput, targetCode) {
        this.totalChars = targetCode.length;
        this.correctChars = 0;
        this.incorrectChars = 0;
        this.errors = [];
        
        const comparison = [];
        
        for (let i = 0; i < targetCode.length; i++) {
            const targetChar = targetCode[i];
            const userChar = userInput[i] || '';
            
            if (userChar === targetChar) {
                this.correctChars++;
                comparison.push({
                    index: i,
                    char: targetChar,
                    status: 'correct'
                });
            } else if (userChar === '') {
                // Not yet typed
                comparison.push({
                    index: i,
                    char: targetChar,
                    status: 'pending'
                });
            } else {
                // Incorrect character
                this.incorrectChars++;
                this.errors.push({
                    index: i,
                    expected: targetChar,
                    actual: userChar
                });
                comparison.push({
                    index: i,
                    char: targetChar,
                    status: 'incorrect',
                    userChar: userChar
                });
            }
        }
        
        return {
            comparison,
            correctChars: this.correctChars,
            incorrectChars: this.incorrectChars,
            totalChars: this.totalChars,
            errors: this.errors
        };
    }

    /**
     * Calculate final score based on speed and accuracy
     * @returns {number} - Final score (0-1000)
     */
    calculateScore() {
        const wpm = this.calculateWPM();
        const accuracy = this.calculateAccuracy();
        
        // Score formula: (WPM * accuracy%) / 10
        // Max realistic score: 100 WPM * 100% / 10 = 1000 points
        const score = Math.round((wpm * accuracy) / 10);
        
        return Math.max(0, Math.min(1000, score));
    }

    /**
     * Get time elapsed in seconds
     * @returns {number} - Seconds elapsed
     */
    getTimeElapsed() {
        if (!this.startTime) {
            return 0;
        }
        
        const endTime = this.endTime || Date.now();
        return Math.round((endTime - this.startTime) / 1000);
    }

    /**
     * Reset all scoring data
     */
    reset() {
        this.startTime = null;
        this.endTime = null;
        this.totalChars = 0;
        this.correctChars = 0;
        this.incorrectChars = 0;
        this.errors = [];
    }

    /**
     * Get detailed statistics
     * @returns {Object} - All statistics
     */
    getStats() {
        return {
            wpm: this.calculateWPM(),
            accuracy: this.calculateAccuracy(),
            score: this.calculateScore(),
            timeElapsed: this.getTimeElapsed(),
            correctChars: this.correctChars,
            incorrectChars: this.incorrectChars,
            totalChars: this.totalChars,
            errors: this.errors.length
        };
    }
}
