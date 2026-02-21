"use client";

import { useState } from "react";
import Link from "next/link";
import { T } from "gt-next";
import { Currency, Num, Branch } from "gt-next/client";
import { beers, type BeerStyle } from "@/data/beers";
import StyleFilter from "./StyleFilter";
import PourSizeSelector, { type PourSize } from "./PourSizeSelector";

export default function MenuPage() {
  const [style, setStyle] = useState<BeerStyle | null>(null);
  const [pourSize, setPourSize] = useState<PourSize>("pint");

  const filtered = style ? beers.filter((b) => b.style === style) : beers;

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <StyleFilter selected={style} onChange={setStyle} />
        <PourSizeSelector selected={pourSize} onChange={setPourSize} />
      </div>

      <div className="grid gap-4">
        {filtered.map((beer) => (
          <Link
            key={beer.slug}
            href={`/menu/${beer.slug}`}
            className="block bg-stone-800 rounded-lg p-6 hover:bg-stone-700/80 transition-colors group"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex-1">
                <T>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-stone-200 font-bold group-hover:text-amber-400 transition-colors">
                      {beer.name}
                    </h3>
                    <span className="text-xs font-medium uppercase tracking-wider px-2 py-0.5 rounded bg-amber-900/40 text-amber-400">
                      <Branch
                        branch={beer.style}
                        IPA={<>IPA</>}
                        Stout={<>Stout</>}
                        Lager={<>Lager</>}
                        Sour={<>Sour</>}
                        Wheat={<>Wheat</>}
                        Porter={<>Porter</>}
                      />
                    </span>
                  </div>
                  <p className="text-stone-400 text-sm line-clamp-2">{beer.description}</p>
                </T>
              </div>
              <div className="flex items-center gap-6 flex-shrink-0">
                <T>
                  <div className="text-stone-400 text-sm">
                    <span className="text-stone-500">ABV</span>{" "}
                    <span className="text-stone-200"><Num options={{ style: "percent", maximumFractionDigits: 1 }}>{beer.abv / 100}</Num></span>
                  </div>
                  <div className="text-stone-400 text-sm">
                    <span className="text-stone-500">IBU</span>{" "}
                    <span className="text-stone-200"><Num>{beer.ibu}</Num></span>
                  </div>
                </T>
                <div className="text-amber-400 font-bold text-lg">
                  <Currency currency="USD">{beer.prices[pourSize]}</Currency>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
