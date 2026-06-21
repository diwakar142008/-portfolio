"use client";

import { useEffect, useRef } from "react";
import { Chart } from "chart.js/auto";

export function SkillRadarChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    new Chart(ctx, {
      type: "radar",
      data: {
        labels: ["Python", "ML/DL", "NLP/LLM", "Frontend", "Backend", "Tools"],
        datasets: [
          {
            label: "Skill Level",
            data: [95, 90, 88, 85, 80, 85],
            backgroundColor: "rgba(0, 229, 255, 0.2)",
            borderColor: "rgba(0, 229, 255, 1)",
            borderWidth: 2,
            pointBackgroundColor: "rgba(0, 229, 255, 1)",
            pointBorderColor: "#fff",
            pointHoverBackgroundColor: "#fff",
            pointHoverBorderColor: "rgba(0, 229, 255, 1)",
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        scales: {
          r: {
            beginAtZero: true,
            max: 100,
            ticks: {
              color: "rgba(255, 255, 255, 0.5)",
              backdropColor: "transparent",
            },
            grid: {
              color: "rgba(255, 255, 255, 0.1)",
            },
            angleLines: {
              color: "rgba(255, 255, 255, 0.1)",
            },
            pointLabels: {
              color: "rgba(255, 255, 255, 0.8)",
              font: {
                size: 12,
              },
            },
          },
        },
        plugins: {
          legend: {
            display: false,
          },
        },
      },
    });
  }, []);

  return <canvas ref={canvasRef} />;
}
