// src/Components/EmotionDetector.jsx
import React, { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";

const EmotionDetector = ({ onDetect }) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [emotion, setEmotion] = useState("");

  useEffect(() => {
    const loadModels = async () => {
      const MODEL_URL = "/models";
      await Promise.all([
        faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
        faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL),
      ]);
      startVideo();
    };
    loadModels();
  }, []);

  const startVideo = () => {
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => {
         if (videoRef.current) {
  videoRef.current.srcObject = stream;
} else {
  console.warn("Video element not ready yet");
}

        setLoading(false);
      })
      .catch((err) => console.error("Camera error:", err));
  };

  const handleVideoPlay = () => {
    const interval = setInterval(async () => {
      if (!videoRef.current) return;

      const detections = await faceapi
        .detectAllFaces(videoRef.current, new faceapi.TinyFaceDetectorOptions())
        .withFaceExpressions();

      const canvas = canvasRef.current;
      const displaySize = {
        width: videoRef.current.width,
        height: videoRef.current.height,
      };
      faceapi.matchDimensions(canvas, displaySize);
      const resizedDetections = faceapi.resizeResults(detections, displaySize);

      // clear and redraw every frame
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      faceapi.draw.drawDetections(canvas, resizedDetections);
      faceapi.draw.drawFaceExpressions(canvas, resizedDetections);

      if (detections.length > 0) {
        const expr = detections[0].expressions;
        const detected = Object.keys(expr).reduce((a, b) =>
          expr[a] > expr[b] ? a : b
        );
        setEmotion(detected);
        onDetect(detected);
      }
    }, 1000);

    return () => clearInterval(interval);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "1rem" }}>
      <h3>🎥 Live Emotion Detection</h3>
      {loading ? (
        <p>Loading camera and AI models...</p>
      ) : (
        <div style={{ position: "relative", display: "inline-block" }}>
          <video
            ref={videoRef}
            autoPlay
            muted
            width="360"
            height="270"
            onPlay={handleVideoPlay}
            style={{ borderRadius: "10px" }}
          />
          <canvas
            ref={canvasRef}
            width="360"
            height="270"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
            }}
          />
        </div>
      )}
      <p style={{ marginTop: "1rem", fontSize: "1.2rem" }}>
        Detected Emotion: <strong>{emotion || "None"}</strong>
      </p>
    </div>
  );
};

export default EmotionDetector;
