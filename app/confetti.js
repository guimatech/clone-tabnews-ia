"use client";

import { useEffect, useState } from "react";
import Confetti from "react-confetti";

export default function PageConfetti() {
  const [viewport, setViewport] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const updateViewport = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    };

    updateViewport();
    window.addEventListener("resize", updateViewport);

    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  if (!viewport.width || !viewport.height) {
    return null;
  }

  return (
    <Confetti
      width={viewport.width}
      height={viewport.height}
      numberOfPieces={180}
      recycle={false}
      style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 2 }}
    />
  );
}
