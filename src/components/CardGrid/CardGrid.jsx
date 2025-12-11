import Card from "../Card/Card";
import "./CardGrid.css";


export default function CardGrid({ cards, handleCardClick }) {
  return (
    <div className="card-grid">
      {cards.map(card => (
        <Card
          key={card.id}
          card={card}
          onClick={() => handleCardClick(card.id)}
        />
      ))}
    </div>
  );
}

