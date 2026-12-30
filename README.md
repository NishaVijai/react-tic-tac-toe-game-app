# react-tic-tac-toe-game-app

A Tic-Tac-Toe game built with **React**.

## Live Demo

Hosted on **Netlify**:  
👉 https://tic-tac-toe-game-app-react.netlify.app/

## How to Play

1. Click on any empty square to place a mark.
2. Each click randomly places either **X** or **O** (the mark is chosen at random, so the game is unpredictable).
3. The first player to get 3 of the same marks in a row (horizontally, vertically, or diagonally) wins.
4. When someone wins, the winning squares are highlighted and no more moves can be made.
5. Use the move list on the right to jump to any previous step — selecting an earlier step removes all later moves from the history.

## Screenshot

<img width="3840" height="1960" alt="React Tic-Tac-Toe Game App" src="https://github.com/user-attachments/assets/7389d2cc-53d5-4b3c-9bea-07ac7e55a09e" />

## Getting Started

This is a React application bootstrapped with Create React App.

### Prerequisites

- Node.js installed
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/NishaVijai/react-tic-tac-toe-game-app.git

# Navigate into the project folder
cd react-tic-tac-toe-game-app

# Install dependencies
npm install
```

### Run Locally

```bash
npm run start
```

This starts the development server at `http://localhost:3000`.

### Build for Production

```bash
npm run build
```

## Features

- Built with React (functional components + hooks)
- Random X/O mark on every click for unpredictable gameplay
- Win detection with highlighted winning squares
- Clicks are disabled after a winner is declared
- Move history with jump-to-step navigation
- Responsive game board and instruction panel that does not jump when the move list grows
- Dark theme
