import React, { useEffect, useState } from "react";
import { CardsContext } from "./CardsContext";

function CardsProvider({ children }) {
  const [cards, setCards] = useState([]);

  // Fetch all cards (GET /api/list)
  useEffect(() => {
    const fetchCards = async () => {
      try {
        const res = await fetch("http://localhost:8080/api/list");
        const data = await res.json();
        setCards(data);
      } catch (err) {
        console.error("Error fetching cards:", err);
      }
    };
    fetchCards();
  }, []);

  // Add a new card (POST /api/cards)
  const addCard = async (card) => {
    try {
      const res = await fetch("http://localhost:8080/api/cards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(card) 
      });
      const data = await res.json();
      setCards(prev => [...prev, data]);
    } catch (err) {
      console.error("Error adding card:", err);
    }
  };

  return (
    <CardsContext.Provider value={{ cards, addCard }}>
      {children}
    </CardsContext.Provider>
  );
}

export default CardsProvider;
