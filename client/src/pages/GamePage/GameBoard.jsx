import { Button } from "react-bootstrap";
import { useState } from "react";
import GameCard from "../../shared/GameCard/GameCard";
import _ from "lodash";
import { Fragment } from "react";

export default function GameBoard(props) {
  const { startNextRound, submitGuess, gameState } = props;

  if (!gameState.curRoundCard) {
    return (
      <>
        <div className="d-flex justify-content-center overflow-auto">
          {(gameState?.cards || []).map((card) => (
            <GameCard key={card.id} card={card} />
          ))}
        </div>
        <div className="d-flex justify-content-center p-5">
          <Button variant="primary" size="lg" onClick={startNextRound}>
            Next Round
          </Button>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="d-flex justify-content-center">
        <GameCard card={gameState.curRoundCard} />
      </div>

      <div className="d-flex justify-content-center overflow-auto">
        <DropZone key={0} position={0} submitGuess={submitGuess} />

        {gameState.cards.map((card, index) => (
          <Fragment key={card.id}>
            <GameCard card={card} />
            <DropZone position={index + 1} submitGuess={submitGuess} />
          </Fragment>
        ))}
      </div>
    </>
  );
}

function DropZone({ position, submitGuess }) {
  const [visible, setVisible] = useState(false);

  const handleMouseOver = () => {
    setVisible(true);
  };
  const handleMouseOut = () => {
    setVisible(false);
  };
  const handleOnClick = () => {
    submitGuess(position);
  };
  return (
    <>
      <div
        className="dropzone"
        onMouseEnter={handleMouseOver}
        onMouseLeave={handleMouseOut}
      >
        <button onClick={handleOnClick}>
          {visible && <img src="down-arrow.ico" alt="dropzone" />}
        </button>
      </div>
    </>
  );
}
