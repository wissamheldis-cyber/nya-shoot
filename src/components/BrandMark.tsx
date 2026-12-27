import React from "react";

interface BrandMarkProps {
  size?: number;
  className?: string;
}

export function BrandMark({ size = 36, className = "" }: BrandMarkProps) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full bg-[#F7F6F3] text-[#070707] select-none shrink-0 ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 100 100"
        width={size}
        height={size}
        className="w-full h-full"
      >
        <defs>
          <linearGradient id="nyasFade" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#070707" stopOpacity="1" />
            <stop offset="72%" stopColor="#070707" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#070707" stopOpacity="0.45" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="49" fill="#F7F6F3" />
        <text
          x="50"
          y="56"
          textAnchor="middle"
          fill="url(#nyasFade)"
          fontFamily="var(--font-inter), sans-serif"
          fontWeight="500"
          fontSize="24"
          letterSpacing="1.8"
        >
          NYAS
        </text>
      </svg>
    </span>
  );
}
