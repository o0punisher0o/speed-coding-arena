// Home screen with start button and difficulty selection
export class HomeScreen {
    constructor(container, onStart) {
        this.container = container;
        this.onStart = onStart;
        this.selectedDifficulty = 'normal';
    }

    /**
     * Render the home screen
     */
    render() {
        this.container.innerHTML = `
            <div class="home-screen">
                <h1 class="neon-glow">⚡ SPEED CODING ARENA ⚡</h1>
                <p>
                    Test your coding speed against an AI opponent!<br>
                    Type the code as fast and accurately as possible.<br>
                    Beat the AI to win!
                </p>
                
                <div class="difficulty-selector">
                    <h3>Select Difficulty:</h3>
                    <div class="difficulty-buttons">
                        <button class="difficulty-btn" data-difficulty="easy">
                            <span class="difficulty-icon">🟢</span>
                            <span class="difficulty-name">EASY</span>
                            <span class="difficulty-desc">Short snippets, Slow AI</span>
                        </button>
                        <button class="difficulty-btn active" data-difficulty="normal">
                            <span class="difficulty-icon">🟡</span>
                            <span class="difficulty-name">NORMAL</span>
                            <span class="difficulty-desc">Medium snippets, Normal AI</span>
                        </button>
                        <button class="difficulty-btn" data-difficulty="hard">
                            <span class="difficulty-icon">🔴</span>
                            <span class="difficulty-name">HARD</span>
                            <span class="difficulty-desc">Long snippets, Fast AI</span>
                        </button>
                    </div>
                </div>
                
                <button class="btn start-btn" id="startButton">START GAME</button>
                
                <div style="margin-top: 40px; color: var(--text-secondary);">
                    <p>🎯 Type accurately for higher scores</p>
                    <p>⚡ Speed matters - but so does precision</p>
                    <p>🤖 AI difficulty adapts to challenge you</p>
                </div>
            </div>
        `;
        
        // Add event listeners to difficulty buttons
        const difficultyButtons = document.querySelectorAll('.difficulty-btn');
        difficultyButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                difficultyButtons.forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                btn.classList.add('active');
                // Store selected difficulty
                this.selectedDifficulty = btn.dataset.difficulty;
            });
        });
        
        // Add event listener to start button
        const startButton = document.getElementById('startButton');
        if (startButton) {
            startButton.addEventListener('click', () => {
                if (this.onStart) {
                    this.onStart(this.selectedDifficulty);
                }
            });
        }
    }

    /**
     * Clear the home screen
     */
    clear() {
        this.container.innerHTML = '';
    }
}
