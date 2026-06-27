import React, { useState } from "react";
import { useCards } from "../context/CardsContext";

function AddCard() {
  const [formData, setFormData] = useState({
    title: "",
    number: "",

  });

  const { addCard } = useCards();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({...prev,[name]: value, // dynamically update field by name
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newCard = {
      ...formData,
      number: parseInt(formData.number), // ensure number is numeric
    };

    addCard(newCard);

    // reset all fields
    setFormData({ title: "", number: ""});
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="title"
        value={formData.title}
        onChange={handleChange}
        placeholder="Title"
      />
      <input
        name="number"
        value={formData.number}
        onChange={handleChange}
        placeholder="Number"
      />
      <button type="submit">Add Card</button>
    </form>
  );
}

export default AddCard;
