import { Container, Spinner } from "react-bootstrap";
import ErrorAlert from "../../shared/ErrorAlert/ErrorAlert";
import GameStats from "./GameStats";
import GameTimer from "./GameTimer";
import GameComplete from "./GameComplete";
import GameBoard from "./GameBoard";

export default function __GamePage(props) {
  const { startNewGame, startNextRound, submitGuess } = props;
  const { loading, message, gameState } = props;

  const handleTimeUp = () => {
    if (gameState && gameState.curRoundCard) {
      submitGuess(-1);
    }
  };

  if (loading) return <Spinner className="d-block m-auto mt-5" />;

  if (message) return <ErrorAlert message={message} onClick={startNewGame} />;

  if (!gameState)
    return <ErrorAlert message="No game found" onClick={startNewGame} />;

  return (
    <>
      <Container className="my-5">
        <GameStats gameState={gameState} />
        {gameState?.completed && <GameComplete {...{gameState, startNewGame}} />}

        {gameState.curRoundCard && (
          <GameTimer
            {...{
              timeLimit: gameState?.config?.roundTimeLimit || 30,
              onTimeUp: handleTimeUp,
            }}
          />
        )}


        {!gameState?.completed && <GameBoard {...{ startNextRound, submitGuess, gameState }} />}
        
      </Container>
    </>
  );
}
