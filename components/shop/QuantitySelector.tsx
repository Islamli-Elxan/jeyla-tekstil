"use client";

import { Minus, Plus } from "lucide-react";

interface QuantitySelectorProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

export function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 99,
}: QuantitySelectorProps) {
  const dec = () => onChange(Math.max(min, value - 1));
  const inc = () => onChange(Math.min(max, value + 1));

  return (
    <div className="inline-flex h-12 items-center overflow-hidden rounded-full border border-espresso-900">
      <button
        onClick={dec}
        className="flex h-full w-12 items-center justify-center text-espresso-900 transition-colors hover:bg-cream-100 disabled:opacity-40"
        disabled={value <= min}
        aria-label="Azalt"
      >
        <Minus className="h-4 w-4" />
      </button>
      <span className="flex h-full w-12 items-center justify-center text-sm font-medium">
        {value}
      </span>
      <button
        onClick={inc}
        className="flex h-full w-12 items-center justify-center text-espresso-900 transition-colors hover:bg-cream-100 disabled:opacity-40"
        disabled={value >= max}
        aria-label="Artır"
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
