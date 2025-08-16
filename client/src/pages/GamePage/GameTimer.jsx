import { useState, useEffect } from "react";
import { ProgressBar, Alert } from "react-bootstrap";

export default function GameTimer(props) {
  const { timeLimit, onTimeUp } = props;
  const [timeLeft, setTimeLeft] = useState(timeLimit);

  useEffect(() => {
    if (timeLeft < 1) {
      onTimeUp();
    }
  }, [timeLeft]);

  useEffect(() => {
    const intId = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => {
      clearInterval(intId);
    };
  }, []);

  const progress = (timeLeft / timeLimit) * 100;

  const isWarning = timeLeft <= 10;
  const isDanger = timeLeft <= 5;

  const variant = isDanger ? "danger" : isWarning ? "warning" : "success";

  return (
    <>
      <Alert variant={variant} style={{ maxWidth: "20rem" }} className="m-auto">
        <div className="d-flex justify-content-between mb-2">
          <span>⏰ Remaining Time: </span>
          <span>{timeLeft}s</span>
        </div>
        <ProgressBar
          variant={variant}
          now={progress}
          animated={isWarning}
          striped={isWarning}
        />
      </Alert>
    </>
  );
}
