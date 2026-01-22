// src/Components/MoodContent.jsx
import React from "react";

const moodTexts = {
  happy: "Keep smiling! Today is your day 🌞",
  sad: "Take a deep breath. It’s okay to rest 🫶",
  calm: "Peace within is peace everywhere 🌿",
  angry: "Try to relax. A calm mind wins every time 🔥",
};

const MoodContent = ({ emotion }) => {
  return (
    <div style={{ textAlign: "center", marginTop: "2rem", fontSize: "1.3rem" }}>
      <p>{moodTexts[emotion] || "Select your mood above to begin!"}</p>
    </div>
  );
};

export default MoodContent;
