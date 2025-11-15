// Result screen showing game outcome
export class ResultScreen {
    constructor(container, onRestart) {
        this.container = container;
        this.onRestart = onRestart;
    }

    /**
     * Render the result screen
     * @param {string} winner - 'player' or 'ai'
     * @param {Object} stats - Game statistics
     */
    render(winner, stats) {
        const isWinner = winner === 'player';
        const resultClass = isWinner ? 'winner' : 'loser';
        const resultText = isWinner ? '🎉 YOU WIN! 🎉' : '😔 AI WINS 😔';
        const resultMessage = isWinner 
            ? 'Congratulations! You beat the AI opponent!' 
            : 'The AI was faster this time. Try again!';
        
        this.container.innerHTML = `
            <div class="result-screen">
                <h1>GAME OVER</h1>
                <div class="${resultClass}">${resultText}</div>
                <p style="color: var(--text-secondary); margin-bottom: 30px;">${resultMessage}</p>
                
                <div class="result-stats">
                    <h2 style="color: var(--neon-purple); margin-bottom: 20px;">Your Stats</h2>
                    <div class="stat-row">
                        <span class="stat-label">Final Score:</span>
                        <span class="stat-value">${stats.score || 0}</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">Speed:</span>
                        <span class="stat-value">${stats.wpm || 0} WPM</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">Accuracy:</span>
                        <span class="stat-value">${stats.accuracy || 0}%</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">Time:</span>
                        <span class="stat-value">${stats.timeElapsed || 0}s</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">Errors:</span>
                        <span class="stat-value">${stats.errors || 0}</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">Correct Chars:</span>
                        <span class="stat-value">${stats.correctChars || 0}/${stats.totalChars || 0}</span>
                    </div>
                </div>
                
                <button class="btn" id="restartButton">PLAY AGAIN</button>
            </div>
        `;
        
        // Add event listener to restart button
        const restartButton = document.getElementById('restartButton');
        if (restartButton) {
            restartButton.addEventListener('click', () => {
                if (this.onRestart) {
                    this.onRestart();
                }
            });
        }
    }

    /**
     * Clear the result screen
     */
    clear() {
        this.container.innerHTML = '';
    }
}
