import { T } from "gt-next";
import { brewingSteps, faqItems } from "@/data/faq";
import FAQAccordion from "@/components/FAQAccordion";

const galleryColors = [
  "bg-amber-900/40",
  "bg-stone-800",
  "bg-amber-800/30",
  "bg-stone-700",
  "bg-amber-900/20",
  "bg-stone-800/80",
];

const galleryLabels = [
  "Brewhouse",
  "Fermentation Hall",
  "Barrel Room",
  "Taproom Bar",
  "Patio",
  "Grain Silo",
];

export default function TourPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <T>
        <h1 className="text-3xl font-bold text-stone-100 mb-2">Brewery Tour</h1>
        <p className="text-stone-400 mb-12">
          Step behind the bar and into the heart of our operation. See where every pint begins and learn what makes our beers different.
        </p>
      </T>

      {/* Photo Gallery */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-stone-100 mb-6"><T>The Brewery</T></h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryColors.map((color, i) => (
            <div key={i} className={`${color} rounded-lg aspect-[4/3] flex items-center justify-center`}>
              <T>
                <span className="text-stone-400 text-sm font-medium">{galleryLabels[i]}</span>
              </T>
            </div>
          ))}
        </div>
      </section>

      {/* Brewing Process Timeline */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-stone-100 mb-8"><T>The Brewing Process</T></h2>
        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-amber-900/40 hidden sm:block" />
          <div className="space-y-8">
            {brewingSteps.map((step, i) => (
              <div key={i} className="sm:pl-12 relative">
                <div className="hidden sm:flex absolute left-0 top-1 w-8 h-8 rounded-full bg-amber-400 text-stone-950 items-center justify-center font-bold text-sm">
                  {i + 1}
                </div>
                <div className="bg-stone-800 rounded-lg p-6">
                  <T>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="sm:hidden w-6 h-6 rounded-full bg-amber-400 text-stone-950 flex items-center justify-center font-bold text-xs flex-shrink-0">
                        {i + 1}
                      </span>
                      <h3 className="text-stone-200 font-bold">{step.name}</h3>
                    </div>
                    <p className="text-stone-400 text-sm leading-relaxed">{step.description}</p>
                  </T>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-2xl font-bold text-stone-100 mb-6"><T>Frequently Asked Questions</T></h2>
        <FAQAccordion
          items={faqItems.map((item) => ({
            question: <T>{item.question}</T>,
            answer: <T>{item.answer}</T>,
          }))}
        />
      </section>
    </div>
  );
}
