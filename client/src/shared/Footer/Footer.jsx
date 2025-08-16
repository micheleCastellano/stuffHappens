import { Container, Col, Row } from "react-bootstrap";
import { useLocation } from "react-router";

export default function Footer() {
  const location = useLocation();
  const colorClass = location.pathname === "/" ? "text-yellow" : "text-green";

  return (
    <footer className={colorClass + " py-3 mt-auto"}>
      <Container>
        <Row>
          <Col className="text-center">
            <p className="mb-0">
              &copy;2025 Michele Castellano. All rights reserved.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}
