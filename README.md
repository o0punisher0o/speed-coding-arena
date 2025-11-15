# ⚡ Speed Coding Arena

A futuristic browser-based game where you compete against an AI opponent in typing code snippets as fast and accurately as possible.

## 🎮 Game Features

- **Code Generation**: Random code snippets in Python, JavaScript, and Pseudocode
- **AI Opponent**: Simulated AI with variable typing speed and realistic behavior
- **Real-time Scoring**: Track your WPM (Words Per Minute), accuracy, and errors
- **Error Highlighting**: Visual feedback for incorrect characters with animations
- **Neon Dark Mode UI**: Futuristic design with glowing neon accents
- **Progressive Difficulty**: AI adapts speed based on game settings

## 🚀 How to Run

### In Quadcode.ai IDE:

1. Create a new project folder named `speed-coding-arena`
2. Copy all files maintaining the directory structure shown below
3. Open `index.html` in the IDE's browser preview
4. Click "START GAME" to begin!

### Locally:

1. Clone or download the project
2. Open `index.html` in any modern web browser (Chrome, Firefox, Safari, Edge)
3. No build process or dependencies required!

## 📁 Project Structure

```
speed-coding-arena/
├── index.html                 # Main HTML entry point
├── README.md                  # This file
└── src/
    ├── main.js               # Application controller
    ├── styles.css            # Neon dark mode styling
    ├── components/           # Reusable UI components
    │   ├── CodeBox.js       # Displays code to type
    │   ├── InputArea.js     # Player input field
    │   ├── OpponentProgress.js  # AI progress bar
    │   └── Scoreboard.js    # Statistics display
    ├── screens/             # Game screens
    │   ├── HomeScreen.js    # Start menu
    │   ├── GameScreen.js    # Main gameplay
    │   └── ResultScreen.js  # Final results
    └── logic/               # Game logic modules
        ├── codeGenerator.js # Code snippet generation
        ├── speedSimulation.js # AI opponent simulation
        └── scoring.js       # Accuracy & speed calculation
```

## 🎯 How to Play

1. **Start**: Click "START GAME" on the home screen
2. **Type**: A code snippet will appear - type it exactly in the input area below
3. **Compete**: Race against the AI opponent shown in the progress bar
4. **Win**: Complete the code faster than the AI with good accuracy
5. **Repeat**: Click "PLAY AGAIN" to try another round

## 🏆 Scoring System

- **WPM (Words Per Minute)**: Typing speed calculation (1 word = 5 characters)
- **Accuracy**: Percentage of correctly typed characters
- **Final Score**: Formula: `(WPM × Accuracy%) / 10` (max 1000 points)
- **Errors**: Count of incorrect characters typed

## 🤖 AI Opponent

The AI opponent simulates realistic typing behavior:
- **Variable Speed**: Adjusts WPM based on difficulty setting
- **Randomness**: Slight variations in typing speed for realism
- **Progressive**: Completes code at consistent pace

## 🎨 UI Features

- **Neon Dark Theme**: Cyberpunk-inspired color scheme
- **Real-time Highlighting**: 
  - Green: Correct characters
  - Red: Incorrect characters with shake animation
  - Blue: Current typing position
- **Smooth Animations**: Glowing effects and transitions
- **Responsive Design**: Works on desktop and tablet screens

## 🛠️ Technical Details

- **Pure JavaScript**: No external libraries or frameworks
- **ES6 Modules**: Clean, modular code architecture
- **Event-Driven**: Reactive UI updates
- **Performance**: Optimized for smooth 60fps animations

## 📝 Code Highlights

### Character-by-Character Comparison
The scoring system compares user input with target code in real-time, providing instant visual feedback for each character.

### AI Speed Simulation
The AI opponent uses WPM-based calculations with randomness factors to create realistic typing behavior that challenges players.

### Modular Architecture
Each component is self-contained and reusable, making the codebase easy to maintain and extend.

## 🎓 Learning Outcomes

This project demonstrates:
- Component-based architecture in vanilla JavaScript
- Real-time text comparison algorithms
- Animation and visual feedback systems
- Game state management
- Modular code organization

## 🔮 Future Enhancements

- Multiple difficulty levels
- Leaderboard system
- More programming languages
- Custom code snippets
- Multiplayer mode
- Sound effects
- Achievement system

## 📄 License

Free to use for educational purposes. Created for Quadcode.ai IDE.

---

**Enjoy the game and happy coding! ⚡**
