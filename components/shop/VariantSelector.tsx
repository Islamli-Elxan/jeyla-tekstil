"use client";

import { cn } from "@/lib/utils";
import type { ProductColor, ProductSize } from "@/types";

interface ColorSelectorProps {
  colors: ProductColor[];
  value?: string;
  onChange: (id: string) => void;
}

export function ColorSelector({ colors, value, onChange }: ColorSelectorProps) {
  const selected = colors.find((c) => c.id === value);
  return (
    <div>
      <div className="flex items-center justify-between">
        <span className="heading-eyebrow">Rəng</span>
        {selected && (
          <span className="text-sm text-taupe-500">{selected.name}</span>
        )}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        {colors.map((c) => {
          const active = c.id === value;
          return (
            <button
              key={c.id}
              onClick={() => onChange(c.id)}
              className={cn(
                "relative h-10 w-10 rounded-full border transition-all duration-300",
                active
                  ? "border-espresso-900 ring-2 ring-offset-2 ring-offset-cream-50 ring-espresso-900"
                  : "border-cream-200 hover:border-taupe-500"
              )}
              style={{ backgroundColor: c.hex }}
              title={c.name}
              aria-label={c.name}
              aria-pressed={active}
            />
          );
        })}
      </div>
    </div>
  );
}

interface SizeSelectorProps {
  sizes: ProductSize[];
  value?: string;
  onChange: (id: string) => void;
}

export function SizeSelector({ sizes, value, onChange }: SizeSelectorProps) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <span className="heading-eyebrow">Ölçü</span>
        <button className="text-xs text-bronze-600 hover:text-espresso-900 transition-colors">
          Ölçü cədvəli
        </button>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {sizes.map((s) => {
          const active = s.id === value;
          return (
            <button
              key={s.id}
              onClick={() => onChange(s.id)}
              className={cn(
                "inline-flex h-11 items-center justify-center rounded-full border px-4 text-xs tracking-wide transition-all duration-300",
                active
                  ? "border-espresso-900 bg-espresso-900 text-cream-50"
                  : "border-cream-200 text-espresso-900 hover:border-taupe-500"
              )}
              aria-pressed={active}
            >
              {s.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
