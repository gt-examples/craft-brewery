import { notFound } from "next/navigation";
import Link from "next/link";
import { T } from "gt-next";
import { Currency, Num, Branch } from "gt-next";
import { beers } from "@/data/beers";
import FlavorRadar from "@/components/FlavorRadar";

export function generateStaticParams() {
  return beers.map((beer) => ({ slug: beer.slug }));
}

export default async function BeerDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const beer = beers.find((b) => b.slug === slug);
  if (!beer) notFound();

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <Link href="/menu" className="text-amber-400 hover:text-amber-300 text-sm mb-6 inline-block">
        <T>&larr; Back to Menu</T>
      </Link>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Left column */}
        <div>
          <T>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-medium uppercase tracking-wider px-2 py-1 rounded bg-amber-900/50 text-amber-400">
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
            <h1 className="text-3xl font-bold text-stone-100 mb-4">{beer.name}</h1>
            <p className="text-stone-400 leading-relaxed mb-6">{beer.description}</p>
          </T>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-stone-800 rounded-lg p-4 text-center">
              <T>
                <div className="text-stone-500 text-xs uppercase tracking-wider mb-1">ABV</div>
                <div className="text-stone-200 font-bold text-lg"><Num options={{ style: "percent", maximumFractionDigits: 1 }}>{beer.abv / 100}</Num></div>
              </T>
            </div>
            <div className="bg-stone-800 rounded-lg p-4 text-center">
              <T>
                <div className="text-stone-500 text-xs uppercase tracking-wider mb-1">IBU</div>
                <div className="text-stone-200 font-bold text-lg"><Num>{beer.ibu}</Num></div>
              </T>
            </div>
            <div className="bg-stone-800 rounded-lg p-4 text-center">
              <T>
                <div className="text-stone-500 text-xs uppercase tracking-wider mb-1">SRM</div>
                <div className="text-stone-200 font-bold text-lg"><Num>{beer.srm}</Num></div>
              </T>
            </div>
          </div>

          {/* Prices */}
          <T>
            <h3 className="text-amber-400 font-bold text-lg mb-3">Pricing</h3>
          </T>
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-stone-800 rounded-lg p-4 text-center">
              <T><div className="text-stone-500 text-xs uppercase tracking-wider mb-1">Half Pint</div></T>
              <div className="text-amber-400 font-bold text-lg"><Currency currency="USD">{beer.prices.half}</Currency></div>
            </div>
            <div className="bg-stone-800 rounded-lg p-4 text-center">
              <T><div className="text-stone-500 text-xs uppercase tracking-wider mb-1">Pint</div></T>
              <div className="text-amber-400 font-bold text-lg"><Currency currency="USD">{beer.prices.pint}</Currency></div>
            </div>
            <div className="bg-stone-800 rounded-lg p-4 text-center">
              <T><div className="text-stone-500 text-xs uppercase tracking-wider mb-1">Flight</div></T>
              <div className="text-amber-400 font-bold text-lg"><Currency currency="USD">{beer.prices.flight}</Currency></div>
            </div>
          </div>

          {/* Tasting Notes */}
          <T>
            <h3 className="text-amber-400 font-bold text-lg mb-3">Tasting Notes</h3>
            <p className="text-stone-400 leading-relaxed mb-8">{beer.tastingNotes}</p>
          </T>
        </div>

        {/* Right column */}
        <div>
          <FlavorRadar profile={beer.flavorProfile} />

          <T>
            <h3 className="text-amber-400 font-bold text-lg mt-8 mb-3">Brewing Process</h3>
            <p className="text-stone-400 leading-relaxed mb-8">{beer.brewingProcess}</p>

            <h3 className="text-amber-400 font-bold text-lg mb-3">Food Pairings</h3>
            <ul className="space-y-2">
              {beer.foodPairings.map((pairing, i) => (
                <li key={i} className="flex items-center gap-2 text-stone-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0" />
                  {pairing}
                </li>
              ))}
            </ul>
          </T>
        </div>
      </div>
    </div>
  );
}
