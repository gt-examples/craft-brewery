"use client";

import { T } from "gt-next";
import { Branch } from "gt-next/client";

export type PourSize = "half" | "pint" | "flight";

interface PourSizeSelectorProps {
  selected: PourSize;
  onChange: (size: PourSize) => void;
}

const sizes: PourSize[] = ["half", "pint", "flight"];

export default function PourSizeSelector({ selected, onChange }: PourSizeSelectorProps) {
  return (
    <div className="flex gap-2">
      {sizes.map((size) => (
        <button
          key={size}
          onClick={() => onChange(size)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            selected === size
              ? "bg-amber-400 text-stone-950"
              : "bg-stone-800 text-stone-300 hover:bg-stone-700"
          }`}
        >
          <T>
            <Branch
              branch={size}
              half={<>Half Pint</>}
              pint={<>Pint</>}
              flight={<>Flight</>}
            />
          </T>
        </button>
      ))}
    </div>
  );
}
