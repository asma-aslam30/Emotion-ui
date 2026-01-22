// src/Components/ThemeManager.js
import React, { useEffect } from "react";
import { themes } from "../styles/themes";

const ThemeManager = ({ emotion }) => {
  useEffect(() => {
    const theme = themes[emotion] || themes.calm;
    document.body.style.background = theme.background;
    document.body.style.color = theme.color;
    document.body.style.transition = "all 0.5s ease";
  }, [emotion]);

  return null; // No UI, just effect
};

export default ThemeManager;
