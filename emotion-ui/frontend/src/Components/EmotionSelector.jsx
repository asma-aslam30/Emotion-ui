// src/Components/EmotionSelector.jsx
import React from "react";

const EmotionSelector = ({ onChange }) => {
  const handleChange = async (e) => {
    const emotion = e.target.value;
    onChange(emotion);

    try {
      await fetch("http://127.0.0.1:8000/emotion/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ emotion }),
      });
      console.log("Emotion saved:", emotion);
    } catch (error) {
      console.error("Error saving emotion:", error);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      <h2>Select Your Mood</h2>
      <select onChange={handleChange} defaultValue="">
        <option value="" disabled>-- Choose Emotion --</option>
        <option value="happy">😊 Happy</option>
        <option value="sad">😢 Sad</option>
        <option value="calm">😌 Calm</option>
        <option value="angry">😠 Angry</option>
      </select>
    </div>
  );
};

export default EmotionSelector;
