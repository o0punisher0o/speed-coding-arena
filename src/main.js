import {CodeGenerator} from './logic/codeGenerator.js';
import {SpeedSimulation} from './logic/speedSimulation.js';
import {Scoring} from './logic/scoring.js';
import {HomeScreen} from './screens/HomeScreen.js';
import {GameScreen} from './screens/GameScreen.js';
import {ResultScreen} from './screens/ResultScreen.js';

// Main application controller
class SpeedCodingArena {
    constructor() {
        this.appContainer = document.getElementById('app');
        
        // Initialize logic modules
        this.codeGenerator = new CodeGenerator();
        this.speedSimulation = new SpeedSimulation();
        this.scoring = new Scoring();
        
        // Initialize screens
        this.homeScreen = new HomeScreen(this.appContainer, (difficulty) => this.startGame(difficulty));
        this.gameScreen = null;
        this.resultScreen = new ResultScreen(this.appContainer, () => this.restartGame());
        
        this.currentScreen = null;
        this.currentDifficulty = 'normal';
    }

    /**
     * Initialize and show home screen
     */
    init() {
        this.showHomeScreen();
    }

    /**
     * Show home screen
     */
    showHomeScreen() {
        this.clearCurrentScreen();
        this.homeScreen.render();
        this.currentScreen = 'home';
    }

    /**
     * Start the game with selected difficulty
     * @param {string} difficulty - 'easy', 'normal', or 'hard'
     */
    startGame(difficulty = 'normal') {
        this.currentDifficulty = difficulty;
        this.clearCurrentScreen();
        
        // Create new game screen instance with difficulty
        this.gameScreen = new GameScreen(
            this.appContainer,
            this.codeGenerator,
            this.speedSimulation,
            this.scoring,
            this.currentDifficulty,
            (winner, stats) => this.showResults(winner, stats)
        );
        
        this.gameScreen.render();
        this.currentScreen = 'game';
    }

    /**
     * Show results screen
     * @param {string} winner - 'player' or 'ai'
     * @param {Object} stats - Game statistics
     */
    showResults(winner, stats) {
        this.clearCurrentScreen();
        this.resultScreen.render(winner, stats);
        this.currentScreen = 'result';
    }

    /**
     * Restart the game
     */
    restartGame() {
        this.showHomeScreen();
    }

    /**
     * Clear current screen
     */
    clearCurrentScreen() {
        if (this.currentScreen === 'home') {
            this.homeScreen.clear();
        } else if (this.currentScreen === 'game' && this.gameScreen) {
            this.gameScreen.clear();
        } else if (this.currentScreen === 'result') {
            this.resultScreen.clear();
        }
    }
}

// Initialize application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const app = new SpeedCodingArena();
    app.init();
});
