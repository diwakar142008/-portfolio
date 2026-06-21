"use client";

import { useEffect, useRef } from "react";
import { Chart } from "chart.js/auto";

export function ActivityChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
    const activityData = [30, 45, 60, 50, 75, 65];

    new Chart(ctx, {
      type: "bar",
      data: {
        labels: months,
        datasets: [
          {
            label: "Contributions",
            data: activityData,
            backgroundColor: "rgba(0, 229, 255, 0.6)",
            borderColor: "rgba(0, 229, 255, 1)",
            borderWidth: 2,
            borderRadius: 8,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              color: "rgba(255, 255, 255, 0.5)",
            },
            grid: {
              color: "rgba(255, 255, 255, 0.1)",
            },
          },
          x: {
            ticks: {
              color: "rgba(255, 255, 255, 0.5)",
            },
            grid: {
              color: "rgba(255, 255, 255, 0.1)",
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
