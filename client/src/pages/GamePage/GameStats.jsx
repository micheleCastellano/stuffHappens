import { Row, Col, Card, ProgressBar, Badge } from "react-bootstrap";
import _ from "lodash";

export default function GameStats({ gameState }) {
  const { round, mistakes, cards, config, isDemo } = gameState;
  const { maxMistakes, cardsToWin } = config;

  const cardsProgress = (cards.length / cardsToWin) * 100;
  const mistakesRemaining = maxMistakes - mistakes;
  const collected = cards.length;

  return (
    <Row md={4}>
      <Round round={round} />
      <Collected {...{ collected, cardsToWin, cardsProgress }} />
      <Mistakes {...{ mistakes, maxMistakes }} />
      <Mode isDemo={isDemo}/>
    </Row>
  );
}

function Round({ round }) {
  return (
    <Col className="mb-3">
      <Card className="h-100">
        <Card.Body className="text-center">
          <div className="h5 text-primary">Round</div>
          <div className="h3 mb-0">{round}</div>
        </Card.Body>
      </Card>
    </Col>
  );
}

function Collected({ collected, cardsToWin, cardsProgress }) {
  return (
    <Col className="mb-3">
      <Card className="h-100">
        <Card.Body className="text-center">
          <div className="h5 text-success">Collected</div>
          <div className="h3 mb-2">
            {collected}/{cardsToWin}
          </div>
          <ProgressBar
            variant="success"
            now={cardsProgress}
          />
        </Card.Body>
      </Card>
    </Col>
  );
}

function Mistakes({ mistakes, maxMistakes }) {
  return (
    <Col className="mb-3">
      <Card className=" h-100">
        <Card.Body className="text-center">
          <div className="h5 text-danger">Mistakes</div>
          <div className="mb-2 h3">
            {mistakes}/{maxMistakes}
          </div>
          <div>
            {_.range(maxMistakes).map((i) => (
              <Badge
                key={i}
                bg={i < mistakes ? "danger" : "light"}
                className="me-1"
              >
                ❌
              </Badge>
            ))}
          </div>
        </Card.Body>
      </Card>
    </Col>
  );
}

function Mode({isDemo}) {
  return (
    <Col className="mb-3">
      <Card className=" h-100">
        <Card.Body className="text-center">
          <div className="h5 text-info">Mode</div>
          <Badge bg={isDemo ? "warning" : "info"} className="fs-6">
            {isDemo ? "🎭 Demo" : "🎯 Match"}
          </Badge>
        </Card.Body>
      </Card>
    </Col>
  );
}
