"use client";
import React from "react";
import { motion } from "motion/react";

export default function ColourfulText({ text }: { text: string }) {
  const colors = [
    "rgb(52, 211, 153)",   // Emerald 400
    "rgb(110, 231, 183)",  // Emerald 300
    "rgb(34, 197, 94)",    // Green 500
    "rgb(132, 204, 22)",   // Lime 500
    "rgb(45, 212, 191)",   // Teal 400
    "rgb(94, 234, 212)",   // Teal 300
    "rgb(6, 182, 212)",    // Cyan 500
    "rgb(167, 243, 208)",  // Emerald 200
    "rgb(20, 184, 166)",   // Teal 500
    "rgb(163, 230, 53)",   // Lime 400
  ];

  const [currentColors, setCurrentColors] = React.useState(colors);
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      const shuffled = [...colors].sort(() => Math.random() - 0.5);
      setCurrentColors(shuffled);
      setCount((prev) => prev + 1);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return text.split("").map((char, index) => (
    <motion.span
      key={`${char}-${count}-${index}`}
      initial={{
        y: 0,
      }}
      animate={{
        color: currentColors[index % currentColors.length],
        y: [0, -3, 0],
        scale: [1, 1.01, 1],
        filter: ["blur(0px)", `blur(5px)`, "blur(0px)"],
        opacity: [1, 0.8, 1],
      }}
      transition={{
        duration: 0.5,
        delay: index * 0.05,
      }}
      className="inline-block whitespace-pre font-sans tracking-tight"
    >
      {char}
    </motion.span>
  ));
}
