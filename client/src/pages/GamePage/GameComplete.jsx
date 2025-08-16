import { Alert, Button, Card, Container } from "react-bootstrap";
import GameCard from "../../shared/GameCard/GameCard";

export default function GameComplete({ gameState, startNewGame }) {
  const { won, cards, mistakes, config, isDemo } = gameState;
  const { cardsToWin, maxMistakes } = config;

  const variant = won ? "success" : "danger";
  const message = (() => {
    if (isDemo) {
      return won
        ? "Demo completed successfully!"
        : "Demo finished! Try logging in to play full matches.";
    }

    if (won) {
      return "🎉 Congratulations! You won!";
    } else {
      return mistakes >= maxMistakes
        ? "😔 You made too many mistakes!"
        : "😞 You couldn't complete the game!";
    }
  })();

  return (
    <>
      <Card>
        <Card.Body className="text-center">

          <Alert variant={variant}>
            <Alert.Heading>{message}</Alert.Heading>
          </Alert>

          <div className="d-flex justify-content-center overflow-auto m-0 p-0">
            {cards.map((card) => (
              <GameCard key={card.id} card={card} />
            ))}
          </div>

          <Button onClick={startNewGame}>New Game</Button>
        </Card.Body>
      </Card>
    </>
  );
}
