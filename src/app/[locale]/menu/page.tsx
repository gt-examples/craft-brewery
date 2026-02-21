import { T } from "gt-next";
import { Plural, Num } from "gt-next";
import { beers } from "@/data/beers";
import MenuPage from "@/components/MenuPage";

export default function MenuRoute() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <T>
        <h1 className="text-3xl font-bold text-stone-100 mb-2">Beer Menu</h1>
        <p className="text-stone-400 mb-8">
          <Plural
            n={beers.length}
            singular={<><Num>{beers.length}</Num> beer currently on tap</>}
            plural={<><Num>{beers.length}</Num> beers currently on tap</>}
          />
        </p>
      </T>
      <MenuPage />
    </div>
  );
}
