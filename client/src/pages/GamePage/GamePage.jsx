import { useState, useEffect } from "react";

import { gameAPI } from "../../services/api.mjs";
import __GamePage from "./__GamePage";

import "./GamePage.css";

export default function GamePage() {
  const [gameState, setGameState] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    onMounting();
  }, []);

  const onMounting = async () => {
    try {
      const { active, gameState } = await gameAPI.check();
      if (active) {
        setGameState(gameState);
        setLoading(false);
      } else {
        startNewGame();
      }
    } catch (err){
      console.error("Failed OnMounting", err);
      setMessage(err.message);
    }
  };

  const startNewGame = async () => {
    try {
      setLoading(true);
      setMessage(null);
      const game = await gameAPI.start();
      setGameState(game);
    } catch (err) {
      console.error("Failed Start Game", err);
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  const startNextRound = async () => {
    try {
      const updatedGame = await gameAPI.nextRound();
      setGameState(updatedGame);
    } catch (err) {
      console.error("Failed Next Round", err);
      setMessage(err.message);
    }
  };

  const submitGuess = async (position) => {
    try {
      const updatedGame = await gameAPI.guess(position);
      setGameState(updatedGame);
    } catch (err) {
      console.error("Failed Submit Guess", err);
      setMessage(err.message);
    }
  };

  const __props = {
    startNewGame,
    startNextRound,
    submitGuess,
    gameState,
    loading,
    message,
  };

  return (
    <>
      <__GamePage {...__props} />
    </>
  );
}
