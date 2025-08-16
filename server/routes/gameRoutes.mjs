import express from "express";
import _ from "lodash";
import { validateGuess } from "../middleware/validationMiddleware.mjs";
import { requireAuth } from "../middleware/authMiddleware.mjs";
import {
  createGameState,
  cleanedGameState,
  validateCurRoundCard,
  updGameStateAfterGuess,
} from "../utils/gameState.mjs";
import { cardDao, gameDao } from "../dao/dao.mjs";

const router = express.Router();

// Start new game
router.post("/start", (req, res) => {
  const isDemo = !req.isAuthenticated();

  delete req.session.gameState;

  const initialCards = cardDao.getRandom(3);

  if (initialCards.length < 3) {
    return res.status(500).json({ message: "Not enough cards available" });
  }

  let gameId = null;

  if (!isDemo) {
    gameId = gameDao.create(req.user.id).lastInsertRowid;
    initialCards.forEach((card) => {
      gameDao.addCard(gameId, card.id, null, false, true);
    });
  }

  const gameState = createGameState(
    initialCards,
    isDemo,
    gameId,
    req.user?.id || null
  );

  req.session.gameState = gameState;

  res.json(cleanedGameState(gameState));
});

// Get current game state
router.get("/check", (req, res) => {
  const gameState = req.session.gameState;

  if (!gameState || gameState.completed) {
    return res.json({
      active: false,
      gameState: null,
    });
  }

  res.json({
    active: true,
    gameState: cleanedGameState(gameState),
  });
});

// Get next round card
router.post("/round", (req, res) => {
  const gameState = req.session.gameState;

  if (!gameState || gameState.completed) {
    return res.status(400).json({ message: "No active game found" });
  }

  const newCards = cardDao.getRandom(1, gameState.usedCardIds);
  if (newCards.length === 0) {
    return res.status(404).json({ error: "No more cards available" });
  }

  const newCard = newCards[0];
  newCard.startTime = new Date().toISOString();

  gameState.curRoundCard = newCard;

  res.json(cleanedGameState(gameState));
});

// Submit guess
router.post("/guess", validateGuess, (req, res) => {
  const { position } = req.body;
  const gameState = req.session.gameState;

  if (!gameState || gameState.completed) {
    return res.status(400).json({ messge: "No active game found" });
  }

  const curRoundCard = gameState.curRoundCard;

  if (!curRoundCard) {
    return res.status(400).json({ messge: "No round found" });
  }

  const correct = validateCurRoundCard(
    curRoundCard,
    gameState.cards,
    position,
    gameState.config.roundTimeLimit
  );

  if (!gameState.isDemo) {
    gameDao.addCard(
      gameState.gameId,
      curRoundCard.id,
      gameState.round,
      correct,
      false
    );
  }

  updGameStateAfterGuess(gameState, correct);

  if (!gameState.isDemo && gameState.completed) {
    gameDao.update(
      gameState.gameId,
      gameState.won,
      gameState.cards.length,
      gameState.mistakes
    );
  }

  res.json(cleanedGameState(gameState));
});

// Get game history (authenticated users only)
router.get("/history", requireAuth, (req, res) => {
  const history = gameDao.getHistory(req.user.id);
  res.json(history);
});

export default router;
