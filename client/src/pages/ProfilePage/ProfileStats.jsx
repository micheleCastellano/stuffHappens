import { Container, Row, Col, Card } from "react-bootstrap";
import { Alert, Badge, Button, Spinner } from "react-bootstrap";
import _ from "lodash";

export default function ProfileStats({ gameHistory }) {
  const wonCount = _.size(_.filter(gameHistory, (g) => g.won));
  const total = _.size(gameHistory);
  const winRate = total > 0 ? ((wonCount / total) * 100).toFixed(1) : 0;

  return (
    <>
      <Row xs={1} sm={3} className="mb-5" >
        <StatCard value={total} description="Played Games"/>
        <StatCard value={wonCount} description="Won Games" />
        <StatCard value={winRate + "%"} description="Win Percentage" />
      </Row>
    </>
  );
}

function StatCard({ value, description }) {
  return (
    <>
      <Col className="mb-3">
        <Card className="text-center">
          <Card.Body>
            <div className="h3 text-primary">{value}</div>
            <p className="mb-0">{description}</p>
          </Card.Body>
        </Card>
      </Col>
    </>
  );
}
