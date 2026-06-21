"use client";

import { useEffect, useRef } from "react";
import { Chart } from "chart.js/auto";

export function LanguagesChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    new Chart(ctx, {
      type: "doughnut",
      data: {
        labels: ["Python", "JavaScript", "C/C++", "HTML/CSS", "Other"],
        datasets: [
          {
            data: [40, 25, 15, 15, 5],
            backgroundColor: [
              "rgba(0, 229, 255, 0.8)",
              "rgba(124, 58, 237, 0.8)",
              "rgba(0, 255, 163, 0.8)",
              "rgba(255, 193, 7, 0.8)",
              "rgba(255, 255, 255, 0.3)",
            ],
            borderColor: [
              "rgba(0, 229, 255, 1)",
              "rgba(124, 58, 237, 1)",
              "rgba(0, 255, 163, 1)",
              "rgba(255, 193, 7, 1)",
              "rgba(255, 255, 255, 0.5)",
            ],
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            position: "bottom",
            labels: {
              color: "rgba(255, 255, 255, 0.8)",
              padding: 15,
              font: {
                size: 11,
              },
            },
          },
        },
      },
    });
  }, []);

  return <canvas ref={canvasRef} />;
}
