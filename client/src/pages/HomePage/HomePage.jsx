import { Button, Container, Stack, Modal } from "react-bootstrap";
import { Link as RouterLink } from "react-router";
import { useState } from "react";

import "./HomePage.css";

export default function HomePage() {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <>
      <Stack className="align-items-center Home">
        <h1 className="mt-5">Stuff Happens</h1>
        <h2>Travel Edition</h2>
        <h3>How bad is it?</h3>

        <RouterLink to="/game" className="btn btn-primary play-button mt-4">
          <div className="play-icon"></div>
          Play
        </RouterLink>

        <button className="question-button" onClick={handleShow}>
          ?
        </button>
      </Stack>

      <GameRules {...{ show, handleClose }} />
    </>
  );
}

function GameRules({ show, handleClose }) {
  return (
    <Modal
      centered
      size="lg"
      show={show}
      onHide={handleClose}
      className="instructions"
    >
      <Modal.Header closeButton>
        <Modal.Title>Game Rules</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        The **Stuff Happens** game 🎯 is a single-player card game where you
        must correctly position misfortune cards based on their "misery index"
        (1-100) 📊. You start with 3 randomly dealt cards showing travel-related
        unfortunate situations ✈️💼, each with a visible misfortune rating. In
        each round, you receive a new card showing only the situation name and
        image (but not its misery index) 🤔❓, and you have exactly 30 seconds
        ⏰ to decide where this card belongs among your existing collection. You
        must click on the correct position where the new card should be placed
        to maintain ascending order by misfortune level 📈. If you guess
        correctly within the time limit ✅, you keep the card and it's added to
        your collection with all details revealed 🎉; if you guess wrong or time
        runs out ❌⏳, you lose the card and gain a mistake 😔. **Registered
        users** 👤 play full games where the goal is to collect 6 cards total 🏆
        before making 3 mistakes 💀, while **anonymous users** 👻 can only play
        single-round demos 🎭. The game combines quick decision-making 🧠⚡,
        risk assessment 🎲, and your ability to judge just how unfortunate
        different travel mishaps really are! 🌍💸🤦‍♂️
      </Modal.Body>
      <Modal.Footer>
        <Button variant="primary" onClick={handleClose}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
