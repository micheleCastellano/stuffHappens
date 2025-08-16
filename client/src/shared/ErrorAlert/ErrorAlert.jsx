import { Alert, Button } from "react-bootstrap";

export default function ErrorAlert({message, onClick}) {
  return (
    <Alert variant="danger" className="m-5">
      <Alert.Heading>Error</Alert.Heading>
      <p>{message}</p>
      <Button variant="outline-danger" onClick={onClick}>
        Try Again
      </Button>
    </Alert>
  );
}
