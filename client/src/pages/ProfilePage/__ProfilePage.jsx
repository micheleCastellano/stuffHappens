import { Container, Row, Col, Card } from "react-bootstrap";
import { Alert, Badge, Button, Spinner } from "react-bootstrap";
import _ from "lodash";

import ProfileStats from "./ProfileStats";
import ProfileHistory from "./ProfileHistory";
import ErrorAlert from "../../shared/ErrorAlert/ErrorAlert";

export default function __ProfilePage(props) {
  const {
    user,
    isAuthenticated,
    gameHistory,
    message,
    loading,
    fetchGameHistory,
  } = props;

  if (loading) return <Spinner className="d-block m-auto mt-5" />;

  if (message)
    return <ErrorAlert message={message} onClick={fetchGameHistory} />;

  if (!isAuthenticated) return <></>;

  return (
    <>
      <Container className="py-5">
        <ProfileStats {...{ gameHistory }} />
        <ProfileHistory {...{ gameHistory }} />
      </Container>
    </>
  );
}
