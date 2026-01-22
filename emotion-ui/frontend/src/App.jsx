import React, { useState } from "react";
import EmotionDetector from "../src/Components/EmotionDetecter";
import MoodContent from "./Components/MoodContent";
import MoodHistory from "./Components/MoodHistory";

const App = () => {
  const [emotion, setEmotion] = useState("");

  const handleDetectedEmotion = (detected) => {
    setEmotion(detected);
    fetch("http://127.0.0.1:8000/emotion/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ emotion: detected }),
    }).catch(console.error);
  };

  const themeColors = {
    happy: "#FFFACD",
    sad: "#2F4F4F",
    calm: "#ADD8E6",
    angry: "#FF6347",
    surprised: "#FFD700",
    neutral: "#f5f5f5",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        transition: "background 0.5s ease",
        background: themeColors[emotion] || themeColors.neutral,
        color: emotion === "sad" ? "white" : "black",
      }}
    >
      <h1 style={{ textAlign: "center", paddingTop: "1rem" }}>
        🎭 Emotion-Adaptive UI (AI Mode)
      </h1>

      <EmotionDetector onDetect={handleDetectedEmotion} />
      <MoodContent emotion={emotion} />
      <MoodHistory />
    </div>
  );
};

export default App;


 