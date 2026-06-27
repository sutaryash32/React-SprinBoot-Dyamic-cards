import React from "react";
import { useCards } from "../context/CardsContext";

function CardList() {
  const { cards } = useCards();

  return (
    <div style={{ display: "flex", gap: "16px" }}>
      {cards.map(card => (
        <div key={card.id} style={{ border: "1px solid red", padding: "16px", width: "200px" }}>
          <h3>{card.title}</h3>
          <h4>{card.number}</h4>
        </div>
      ))}
    </div>
  );
}

export default CardList;
