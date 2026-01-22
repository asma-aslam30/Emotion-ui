// src/Components/MoodHistory.jsx
import React, { useEffect, useState } from "react";

const MoodHistory = () => {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/history/");
        const data = await res.json();
        setHistory(data);
      } catch (error) {
        console.error("Error fetching history:", error);
      }
    };
    fetchHistory();
  }, []);

  return (
    <div style={{ marginTop: "2rem", textAlign: "center" }}>
      <h3>🕒 Mood History</h3>
      {history.length === 0 ? (
        <p>No mood entries yet.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {history.map((entry) => (
            <li key={entry.id}>
              <strong>{entry.emotion}</strong> —{" "}
              {new Date(entry.timestamp).toLocaleString()}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MoodHistory;
