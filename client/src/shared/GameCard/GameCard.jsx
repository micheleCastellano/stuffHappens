import "./GameCard.css";
const SERVER_URL = import.meta.env.VITE_SERVER_URL || 'http://localhost:3001';

export default function GameCard({ card }) {
  return (
    <>
      <div className="GameCard">
        <img src={SERVER_URL +"/"+ card.image} alt="card image" />
        {/* <img src={SERVER_URL + '/images/Flight_cancelle.png'} alt="card image" /> */}
        {card.misery_index && (
          <div className="miseryIndex">{card.misery_index}</div>
        )}
        <p>{card.name}</p>
      </div>
    </>
  );
}

