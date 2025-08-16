import { Card, Stack } from "react-bootstrap";
import { Badge } from "react-bootstrap";
import { Link as RouterLink } from "react-router";
import GameCard from "../../shared/GameCard/GameCard";
import formatDate from "../../util/formatDate.mjs"
import _ from "lodash";

export default function ProfileHistory({ gameHistory }) {
  if (_.size(gameHistory) === 0)
    return (
      <div className="text-center py-5">
        <p className="text-muted mb-3">No games played yet.</p>
        <RouterLink to="/game" className="btn btn-primary">
          Play Your First Game
        </RouterLink>
      </div>
    );

  const games = gameHistory.map((game, i) => (
    <Game key={game.id} game={game} i={gameHistory.length - i} />
  ));
  return <>{games}</>;
}

function Game({ game, i }) {
  return (
    <>
      <Card className="mb-3">
        <HeaderGame game={game} i={i} />
        <BodyGame game={game} />
      </Card>
    </>
  );
}

function HeaderGame({ game, i }) {
  return (
    <Card.Header className="bg-greenLight">
      <div className="d-flex justify-content-between align-items-start">
        <div>
          <div className="mb-1 h3">
            Match #{i}
            <Badge bg={game.won ? "success" : "danger"} className="ms-2">
              {game.won ? "Won" : "Lost"}
            </Badge>
          </div>
          <small className="text-muted">{formatDate(game.created_at)}</small>
        </div>
        <div>
          <div>
            <Badge className="me-1">{game.cards_collected} cards</Badge>
            <Badge bg="warning" className="">
              {game.mistakes} errors
            </Badge>
          </div>
        </div>
      </div>
    </Card.Header>
  );
}
function BodyGame({ game }) {
  return (
    <Card.Body className="d-flex overflow-auto">
      {game?.cards.map((card) => (
        <WrapGameCard card={card} key={card.id} />
      ))}
    </Card.Body>
  );
}

function WrapGameCard({ card }) {
  const bg = card.initial_card
    ? "rgba(0, 128, 128, .5)"
    : card.won
    ? "rgba(135,185, 141, 1)"
    : "rgba(217,111,81, .65)";

  let title = card.round_number ? "Round " + card.round_number : "Initial";
  title += card.initial_card ? " card" : card.won ? ": Won" : ": Lost";

  return (
    <Stack
      key={card.id}
      className="WrapGameCard"
      style={{ backgroundColor: bg }}
    >
      <p className="WrapGameCard-title">{title}</p>
      <GameCard card={card} />
    </Stack>
  );
}


