"use client";

import { useMemo } from "react";

export function TrendChart({
  values,
  min,
  max,
  unit,
  label,
}: {
  values: Array<number | null>;
  min: number;
  max: number;
  unit: string;
  label: string;
}) {
  const points = useMemo(() => {
    const clean = values.filter((v): v is number => typeof v === "number" && Number.isFinite(v));
    if (clean.length < 2) return "";
    return clean.map((v, i) => {
      const x = (i / Math.max(1, clean.length - 1)) * 100;
      const y = 100 - ((Math.min(max, Math.max(min, v)) - min) / Math.max(1, max - min)) * 100;
      return `${x},${y}`;
    }).join(" ");
  }, [values, min, max]);

  const current = [...values].reverse().find((v): v is number => typeof v === "number" && Number.isFinite(v));

  return (
    <div className="trend-card">
      <div className="trend-head">
        <div>
          <span className="eyebrow">{label}</span>
          <div className="trend-value">{current == null ? "—" : `${current}${unit}`}</div>
        </div>
        <span className="live-pill"><span /> LIVE</span>
      </div>
      <div className="trend-plot">
        <div className="trend-grid"><i /><i /><i /><i /></div>
        {trendLine(points)}
      </div>
      <div className="trend-foot"><span>{min}{unit}</span><span>Live rolling trend</span><span>{max}{unit}</span></div>
    </div>
  );
}

function trendLine(points: string) {
  if (!points) {
    return <div className="trend-empty">Waiting for live samples…</div>;
  }
  const last = points.split(" ").at(-1)!.split(",");
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="trend-svg" aria-hidden="true">
      <defs>
        <linearGradient id="careTrendFill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#536DFE" stopOpacity="0.24" />
          <stop offset="1" stopColor="#536DFE" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline points={`0,100 ${points} 100,100`} fill="url(#careTrendFill)" stroke="none" />
      <polyline points={points} fill="none" stroke="#536DFE" strokeWidth="2.2" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={last[0]} cy={last[1]} r="2.2" fill="#536DFE" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
