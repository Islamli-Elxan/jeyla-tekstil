"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { SortOption } from "@/types";

interface SortDropdownProps {
  value?: SortOption;
  onChange?: (value: SortOption) => void;
}

export function SortDropdown({
  value = "newest",
  onChange,
}: SortDropdownProps) {
  return (
    <div className="inline-flex items-center gap-3">
      <span className="text-xs tracking-wide uppercase text-taupe-500 hidden sm:inline">
        Sırala:
      </span>
      <Select
        value={value}
        onValueChange={(v) => onChange?.(v as SortOption)}
      >
        <SelectTrigger className="w-[200px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="newest">Ən yenilər</SelectItem>
          <SelectItem value="price-asc">Qiymət: artan</SelectItem>
          <SelectItem value="price-desc">Qiymət: azalan</SelectItem>
          <SelectItem value="best-selling">Ən çox satılan</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
