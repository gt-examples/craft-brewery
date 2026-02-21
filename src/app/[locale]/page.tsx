import Link from "next/link";
import { T } from "gt-next";
import { Currency, Num } from "gt-next";
import { beers } from "@/data/beers";

const featured = beers.filter((b) => b.featured).slice(0, 4);

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative py-24 sm:py-32">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-900/20 to-transparent" />
        <div className="max-w-6xl mx-auto px-4 relative">
          <T>
            <h1 className="text-4xl sm:text-6xl font-bold text-stone-100 mb-4 tracking-tight">
              Crafted with Purpose,<br />Poured with Pride
            </h1>
            <p className="text-lg sm:text-xl text-stone-400 max-w-2xl mb-8">
              Small-batch beers brewed from the finest ingredients. Visit our taproom to taste what happens when tradition meets creativity.
            </p>
          </T>
          <div className="flex gap-4">
            <Link
              href="/menu"
              className="bg-amber-400 text-stone-950 px-6 py-3 rounded-lg font-bold hover:bg-amber-300 transition-colors"
            >
              <T>View the Menu</T>
            </Link>
            <Link
              href="/tour"
              className="border border-stone-600 text-stone-300 px-6 py-3 rounded-lg font-medium hover:border-amber-400 hover:text-amber-400 transition-colors"
            >
              <T>Take a Tour</T>
            </Link>
          </div>
        </div>
      </section>

      {/* Currently on Tap */}
      <section className="py-16 bg-stone-900/50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-stone-100 mb-8"><T>Currently on Tap</T></h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featured.map((beer) => (
              <Link
                key={beer.slug}
                href={`/menu/${beer.slug}`}
                className="bg-stone-800 rounded-lg p-5 hover:bg-stone-700/80 transition-colors group"
              >
                <T>
                  <div className="text-xs font-medium uppercase tracking-wider text-amber-400 mb-2">
                    {beer.style}
                  </div>
                  <h3 className="text-stone-200 font-bold mb-1 group-hover:text-amber-400 transition-colors">
                    {beer.name}
                  </h3>
                  <p className="text-stone-400 text-sm line-clamp-2 mb-3">
                    {beer.description}
                  </p>
                </T>
                <div className="flex items-center justify-between text-sm">
                  <T>
                    <span className="text-stone-500">ABV <span className="text-stone-300"><Num options={{ style: "percent", maximumFractionDigits: 1 }}>{beer.abv / 100}</Num></span></span>
                  </T>
                  <span className="text-amber-400 font-bold">
                    <Currency currency="USD">{beer.prices.pint}</Currency>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Brewery Story */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="max-w-3xl">
            <T>
              <h2 className="text-2xl font-bold text-stone-100 mb-6">Our Story</h2>
              <div className="space-y-4 text-stone-400 leading-relaxed">
                <p>
                  Copperline Brewing Co. was born in a garage in 2018, when two friends with a shared obsession for great beer decided to stop talking about opening a brewery and actually do it. What started as five-gallon batches and hand-labeled bottles has grown into a ten-barrel brewhouse and a taproom that feels like home.
                </p>
                <p>
                  We believe in brewing with intention. Every recipe is developed through weeks of test batches, tasting sessions, and honest feedback. We source our grain from regional maltsters, our hops from family-owned farms, and our yeast from carefully maintained house cultures. No shortcuts, no compromises.
                </p>
                <p>
                  The taproom is the heart of what we do. It is where regulars become friends, where new beers debut, and where the line between brewer and drinker disappears. Pull up a stool, order a flight, and stay a while. This is your brewery too.
                </p>
              </div>
            </T>
          </div>
        </div>
      </section>

      {/* Taproom Hours */}
      <section className="py-16 bg-stone-900/50">
        <div className="max-w-6xl mx-auto px-4">
          <T>
            <h2 className="text-2xl font-bold text-stone-100 mb-6">Taproom Hours</h2>
            <div className="grid sm:grid-cols-2 gap-4 max-w-lg">
              <div className="bg-stone-800 rounded-lg p-4">
                <div className="text-stone-500 text-sm mb-1">Monday - Thursday</div>
                <div className="text-stone-200 font-medium">3:00 PM - 10:00 PM</div>
              </div>
              <div className="bg-stone-800 rounded-lg p-4">
                <div className="text-stone-500 text-sm mb-1">Friday</div>
                <div className="text-stone-200 font-medium">2:00 PM - 11:00 PM</div>
              </div>
              <div className="bg-stone-800 rounded-lg p-4">
                <div className="text-stone-500 text-sm mb-1">Saturday</div>
                <div className="text-stone-200 font-medium">12:00 PM - 11:00 PM</div>
              </div>
              <div className="bg-stone-800 rounded-lg p-4">
                <div className="text-stone-500 text-sm mb-1">Sunday</div>
                <div className="text-stone-200 font-medium">12:00 PM - 8:00 PM</div>
              </div>
            </div>
          </T>
        </div>
      </section>
    </div>
  );
}
