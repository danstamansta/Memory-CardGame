import "./Card.css";

export default function Card({ card, onClick }) {
  return (
    <div className ="card">
      <img className="card-img"
        src={card.src}
        alt={card.name}
        onClick={onClick}
      />
      <p>{card.name}</p>
    </div>
  );
}

