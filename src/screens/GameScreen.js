import { CodeBox } from '../components/CodeBox.js';
import { InputArea } from '../components/InputArea.js';
import { OpponentProgress } from '../components/OpponentProgress.js';
import { Scoreboard } from '../components/Scoreboard.js';

// Main game screen
export class GameScreen {
    constructor(container, codeGenerator, speedSimulation, scoring, difficulty, onGameEnd) {
        this.container = container;
        this.codeGenerator = codeGenerator;
        this.speedSimulation = speedSimulation;
        this.scoring = scoring;
        this.difficulty = difficulty || 'normal';
        this.onGameEnd = onGameEnd;
        
        this.codeBox = null;
        this.inputArea = null;
        this.opponentProgress = null;
        this.scoreboard = null;
        
        this.currentCode = '';
        this.gameStarted = false;
        this.gameEnded = false;
        this.timerInterval = null;
    }

    /**
     * Render the game screen
     */
    render() {
        // Get difficulty display info
        const difficultyInfo = {
            easy: {icon: '🟢', color: 'var(--neon-green)'},
            normal: {icon: '🟡', color: 'var(--neon-blue)'},
            hard: {icon: '🔴', color: 'var(--error-red)'}
        };
        const info = difficultyInfo[this.difficulty] || difficultyInfo.normal;
        
        this.container.innerHTML = `
            <div class="game-screen">
                <div class="game-header">
                    <h2 class="neon-glow">⚡ CODING ARENA ⚡</h2>
                    <div class="game-info">
                        <div class="difficulty-badge" style="color: ${info.color};">
                            ${info.icon} ${this.difficulty.toUpperCase()}
                        </div>
                        <div class="timer" id="gameTimer">0s</div>
                    </div>
                </div>
                <div id="codeBoxContainer"></div>
                <div id="inputAreaContainer"></div>
                <div id="opponentProgressContainer"></div>
                <div id="scoreboardContainer"></div>
            </div>
        `;
        
        // Initialize components
        this.codeBox = new CodeBox(document.getElementById('codeBoxContainer'));
        this.inputArea = new InputArea(document.getElementById('inputAreaContainer'));
        this.opponentProgress = new OpponentProgress(document.getElementById('opponentProgressContainer'));
        this.scoreboard = new Scoreboard(document.getElementById('scoreboardContainer'));
        
        // Generate code snippet based on difficulty
        const snippet = this.codeGenerator.generateByDifficulty(this.difficulty);
        this.currentCode = snippet.code;
        
        // Render components
        this.codeBox.render(this.currentCode, snippet.language);
        this.inputArea.render((userInput) => this.handleInput(userInput));
        this.opponentProgress.render();
        this.scoreboard.render();
        
        // Focus input
        this.inputArea.focus();
        
        // Reset game state
        this.gameStarted = false;
        this.gameEnded = false;
        this.scoring.reset();
        this.speedSimulation.reset();
    }

    /**
     * Handle user input
     * @param {string} userInput - Current user input
     */
    handleInput(userInput) {
        // Start game on first input
        if (!this.gameStarted) {
            this.startGame();
        }
        
        if (this.gameEnded) return;
        
        // Compare input with target code
        const result = this.scoring.compareText(userInput, this.currentCode);
        
        // Update code box with comparison
        this.codeBox.updateComparison(result.comparison);
        
        // Update scoreboard
        this.updateScoreboard();
        
        // Check if user finished
        if (userInput.length >= this.currentCode.length) {
            this.endGame('player');
        }
    }

    /**
     * Start the game
     */
    startGame() {
        this.gameStarted = true;
        this.scoring.startTimer();
        
        // Start timer display
        this.timerInterval = setInterval(() => {
            this.updateTimer();
        }, 100);
        
        // Start AI opponent with difficulty
        this.speedSimulation.start(
            this.currentCode,
            this.difficulty,
            (percentage) => {
                this.opponentProgress.updateProgress(percentage);
            },
            () => {
                if (!this.gameEnded) {
                    this.endGame('ai');
                }
            }
        );
    }

    /**
     * Update timer display
     */
    updateTimer() {
        const timerElement = document.getElementById('gameTimer');
        if (timerElement) {
            const elapsed = this.scoring.getTimeElapsed();
            timerElement.textContent = `${elapsed}s`;
        }
    }

    /**
     * Update scoreboard with current stats
     */
    updateScoreboard() {
        const stats = this.scoring.getStats();
        this.scoreboard.updateStats(stats);
    }

    /**
     * End the game
     * @param {string} winner - 'player' or 'ai'
     */
    endGame(winner) {
        if (this.gameEnded) return;
        
        this.gameEnded = true;
        this.scoring.stopTimer();
        this.speedSimulation.stop();
        
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
        }
        
        this.inputArea.disable();
        
        // Get final stats
        const finalStats = this.scoring.getStats();
        
        // Call game end callback
        if (this.onGameEnd) {
            setTimeout(() => {
                this.onGameEnd(winner, finalStats);
            }, 1000);
        }
    }

    /**
     * Clear the game screen
     */
    clear() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
        }
        this.speedSimulation.stop();
        this.container.innerHTML = '';
    }
}
