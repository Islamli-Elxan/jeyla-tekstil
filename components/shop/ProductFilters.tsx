"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface FilterState {
  priceMin: number;
  priceMax: number;
  colors: string[];
  materials: string[];
  sizes: string[];
}

interface ProductFiltersProps {
  availableColors: { id: string; name: string; hex: string }[];
  availableMaterials: string[];
  availableSizes: string[];
  priceRange: [number, number];
  onChange?: (filters: FilterState) => void;
}

export function ProductFilters({
  availableColors,
  availableMaterials,
  availableSizes,
  priceRange,
}: ProductFiltersProps) {
  const [openSections, setOpenSections] = useState({
    price: true,
    colors: true,
    materials: false,
    sizes: false,
  });

  const [price, setPrice] = useState(priceRange[1]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);

  const toggle = (key: keyof typeof openSections) =>
    setOpenSections((s) => ({ ...s, [key]: !s[key] }));

  const toggleItem = (
    list: string[],
    setter: (v: string[]) => void,
    item: string
  ) => {
    setter(list.includes(item) ? list.filter((i) => i !== item) : [...list, item]);
  };

  const clearAll = () => {
    setPrice(priceRange[1]);
    setSelectedColors([]);
    setSelectedMaterials([]);
    setSelectedSizes([]);
  };

  const hasFilters =
    selectedColors.length > 0 ||
    selectedMaterials.length > 0 ||
    selectedSizes.length > 0 ||
    price !== priceRange[1];

  return (
    <aside className="w-full space-y-8">
      <div className="flex items-center justify-between border-b border-cream-200 pb-4">
        <h2 className="heading-eyebrow">Filtrlər</h2>
        {hasFilters && (
          <button
            onClick={clearAll}
            className="text-xs tracking-wide text-bronze-600 hover:text-espresso-900 transition-colors"
          >
            Təmizlə
          </button>
        )}
      </div>

      <FilterSection
        title="Qiymət"
        open={openSections.price}
        onToggle={() => toggle("price")}
      >
        <div className="space-y-3">
          <input
            type="range"
            min={priceRange[0]}
            max={priceRange[1]}
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="w-full accent-bronze-600"
          />
          <div className="flex items-center justify-between text-sm text-taupe-500">
            <span>{priceRange[0]} AZN</span>
            <span className="font-medium text-espresso-900">
              {price} AZN
            </span>
          </div>
        </div>
      </FilterSection>

      <FilterSection
        title="Rəng"
        open={openSections.colors}
        onToggle={() => toggle("colors")}
      >
        <div className="flex flex-wrap gap-2.5">
          {availableColors.map((c) => {
            const active = selectedColors.includes(c.id);
            return (
              <button
                key={c.id}
                onClick={() =>
                  toggleItem(selectedColors, setSelectedColors, c.id)
                }
                className={cn(
                  "group inline-flex h-9 items-center gap-2 rounded-full border px-3 transition-all duration-300",
                  active
                    ? "border-espresso-900 bg-espresso-900/5"
                    : "border-cream-200 hover:border-taupe-500"
                )}
                aria-pressed={active}
                title={c.name}
              >
                <span
                  className="inline-block h-4 w-4 border border-cream-200"
                  style={{ backgroundColor: c.hex }}
                />
                <span className="text-xs text-espresso-900">{c.name}</span>
              </button>
            );
          })}
        </div>
      </FilterSection>

      <FilterSection
        title="Material"
        open={openSections.materials}
        onToggle={() => toggle("materials")}
      >
        <ul className="space-y-2.5">
          {availableMaterials.map((m) => (
            <li key={m}>
              <label className="flex cursor-pointer items-center gap-3 text-sm text-espresso-900">
                <input
                  type="checkbox"
                  checked={selectedMaterials.includes(m)}
                  onChange={() =>
                    toggleItem(selectedMaterials, setSelectedMaterials, m)
                  }
                  className="h-4 w-4 accent-bronze-600"
                />
                <span>{m}</span>
              </label>
            </li>
          ))}
        </ul>
      </FilterSection>

      <FilterSection
        title="Ölçü"
        open={openSections.sizes}
        onToggle={() => toggle("sizes")}
      >
        <div className="flex flex-wrap gap-2">
          {availableSizes.map((s) => {
            const active = selectedSizes.includes(s);
            return (
              <button
                key={s}
                onClick={() =>
                  toggleItem(selectedSizes, setSelectedSizes, s)
                }
                className={cn(
                  "inline-flex h-9 items-center justify-center rounded-full border px-3 text-xs transition-all duration-300",
                  active
                    ? "border-espresso-900 bg-espresso-900 text-cream-50"
                    : "border-cream-200 text-espresso-900 hover:border-taupe-500"
                )}
                aria-pressed={active}
              >
                {s}
              </button>
            );
          })}
        </div>
      </FilterSection>
    </aside>
  );
}

function FilterSection({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-cream-200 pb-6">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between py-2 text-left"
        aria-expanded={open}
      >
        <span className="font-display text-base text-charcoal-950">
          {title}
        </span>
        <ChevronDown
          className={cn(
            "h-4 w-4 text-espresso-900 transition-transform duration-300",
            open && "rotate-180"
          )}
        />
      </button>
      {open && <div className="mt-4">{children}</div>}
    </div>
  );
}
