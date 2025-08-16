[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/uNTgnFHD)
# Exam #1: "Gioco della Sfortuna"
This project is a recreation of the popular game Stuff Happens, developed in accordance with the guidelines provided by the instructor of the Web Application I course, which I attended.

## Student: s333576 CASTELLANO MICHELE 

## React Client Application Routes

- Route /: Home page with game introduction, rules explanation, and main play button.
- Route /game: Main game page where users can play. Includes timer, game stats, card positioning interface, and round management.
- Route /profile: User profile page displaying game statistics and complete match history with detailed card information (authenticated users only).

## API Server

- POST `/api/auth/login`
  - Request body: { username: string, password: string }
  - Response: User object { id: number, username: string } on successful authentication

- POST `/api/auth/logout`
  - No request parameters
  - Response: Empty response, clears session

- GET `/api/auth/check`
  - No request parameters
  - Response: { authenticated: boolean, user?: object } indicating current auth status

- POST `/api/game/start`
  - No request parameters
  - Response: Initial game state with 3 random cards and game configuration

- GET `/api/game/check`
  - No request parameters
  - Response: { active: boolean, gameState: object } indicating current game state

- POST `/api/game/round`
  - No request parameters
  - Response: Updated game state with new round card to position

- POST `/api/game/guess`
  - Request body: { position: number } indicating where to place the current card
  - Response: Updated game state with round result and completion status

- GET `/api/game/history`
  - No request parameters (authenticated users only)
  - Response: Array of completed games with cards, scores, and match details


## Database Tables

- game.sqlite
  - Table `users` - Contains registered users with hashed passwords for authentication.
  - Table `cards` - Contains 50+ misfortune situation cards with names, image paths, and unique misery index values (1-100).
  - Table `games` - Records completed game sessions with user references, win/loss status, cards collected, and mistake counts.
  - Table `game_cards` - Links cards to specific games with round numbers, win status, and initial card flags for match history.

- sessions.sqlite
  - Table `sessions` - Contains active sessions

## Main React Components

- `App` (in `App.jsx`): Main application component handling routing and authentication context.
- `NavigationBar` (in `shared/NavigationBar/NavigationBar.jsx`): Navigation header with user menu, authentication status, and route links.
- `HomePage` (in `pages/HomePage/HomePage.jsx`): Landing page with game introduction, rules explanation, game access.
- `LoginPage` (in `pages/LoginPage/LoginPage.jsx`): Authentication page with form validation and error handling for user login.
- `ProfilePage` (in `pages/ProfilePage/ProfilePage.jsx`): User dashboard showing statistics and detailed game history with card collections.
- `GamePage` (in `pages/GamePage/GamePage.jsx`): Core game controller managing game state, timer coordination, and round progression logic.
- `GameBoard` (in `pages/GamePage/GameBoard.jsx`): Interactive game interface handling card positioning, drop zones, and guess submission.
- `GameCard` (in `shared/GameCard/GameCard.jsx`): Reusable card display component.
- `GameTimer` (in `pages/GamePage/GameTimer.jsx`): 30-second countdown timer with visual progress bar and urgency state indicators.

## Screenshot

![Screenshot](./screenshot1.png)
![Screenshot](./screenshot2.png)


## Users Credentials
- mario, password123
- lucia, password456
