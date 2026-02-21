"use client";

import { T } from "gt-next";
import { Branch } from "gt-next/client";
import { beerStyles, type BeerStyle } from "@/data/beers";

interface StyleFilterProps {
  selected: BeerStyle | null;
  onChange: (style: BeerStyle | null) => void;
}

export default function StyleFilter({ selected, onChange }: StyleFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onChange(null)}
        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
          selected === null
            ? "bg-amber-400 text-stone-950"
            : "bg-stone-800 text-stone-300 hover:bg-stone-700"
        }`}
      >
        <T>All Styles</T>
      </button>
      {beerStyles.map((style) => (
        <button
          key={style}
          onClick={() => onChange(style)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            selected === style
              ? "bg-amber-400 text-stone-950"
              : "bg-stone-800 text-stone-300 hover:bg-stone-700"
          }`}
        >
          <T>
            <Branch
              branch={style}
              IPA={<>IPA</>}
              Stout={<>Stout</>}
              Lager={<>Lager</>}
              Sour={<>Sour</>}
              Wheat={<>Wheat</>}
              Porter={<>Porter</>}
            />
          </T>
        </button>
      ))}
    </div>
  );
}
