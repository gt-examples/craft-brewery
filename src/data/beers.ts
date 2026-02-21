export interface Beer {
  name: string;
  slug: string;
  style: "IPA" | "Stout" | "Lager" | "Sour" | "Wheat" | "Porter";
  abv: number;
  ibu: number;
  srm: number;
  prices: { half: number; pint: number; flight: number };
  description: string;
  tastingNotes: string;
  brewingProcess: string;
  foodPairings: string[];
  flavorProfile: {
    bitter: number;
    sweet: number;
    malty: number;
    hoppy: number;
    fruity: number;
    roasty: number;
  };
  featured?: boolean;
}

export const beers: Beer[] = [
  {
    name: "Amber Trail IPA",
    slug: "amber-trail-ipa",
    style: "IPA",
    abv: 6.8,
    ibu: 65,
    srm: 12,
    prices: { half: 4.5, pint: 7.0, flight: 3.0 },
    description: "A bold West Coast IPA with a deep amber hue and a symphony of citrus and pine hop aromas. Dry-hopped with Citra and Simcoe for layers of grapefruit and resinous character.",
    tastingNotes: "Opens with bursts of grapefruit and tangerine, followed by a piney backbone. The malt provides a biscuity sweetness that balances the assertive bitterness. Finishes dry and crisp.",
    brewingProcess: "Brewed with a blend of pale and crystal malts for color and body. Double dry-hopped over five days with Citra and Simcoe. Cold-conditioned for two weeks to let the hop oils settle into a smooth, aromatic profile.",
    foodPairings: ["Spicy tacos", "Sharp cheddar", "Grilled sausages"],
    flavorProfile: { bitter: 8, sweet: 3, malty: 4, hoppy: 9, fruity: 6, roasty: 1 },
    featured: true,
  },
  {
    name: "Midnight Forge Stout",
    slug: "midnight-forge-stout",
    style: "Stout",
    abv: 5.4,
    ibu: 35,
    srm: 40,
    prices: { half: 4.0, pint: 6.5, flight: 2.75 },
    description: "A silky dry stout inspired by the blacksmith forges of old. Roasted barley and chocolate malt create a deep, opaque pour with a tan creamy head.",
    tastingNotes: "Rich espresso and dark chocolate upfront, with subtle hints of toasted bread. A gentle smokiness lingers on the palate. Medium body with a smooth, dry finish.",
    brewingProcess: "Mashed at a higher temperature for body, using roasted barley, chocolate malt, and flaked oats. Fermented with an Irish ale yeast for a clean, rounded character. Nitrogen-conditioned for a creamy mouthfeel.",
    foodPairings: ["Oysters", "Beef stew", "Dark chocolate cake"],
    flavorProfile: { bitter: 5, sweet: 4, malty: 7, hoppy: 2, fruity: 1, roasty: 9 },
    featured: true,
  },
  {
    name: "Golden Hour Lager",
    slug: "golden-hour-lager",
    style: "Lager",
    abv: 4.8,
    ibu: 20,
    srm: 4,
    prices: { half: 3.5, pint: 5.5, flight: 2.5 },
    description: "A crisp, clean Helles-style lager that captures the warmth of a sunset over the taproom patio. Brewed with German Pilsner malt and noble hops.",
    tastingNotes: "Light bready malt sweetness with a delicate floral hop aroma. Exceptionally clean and refreshing with a subtle honeyed finish. Easy-drinking and perfectly balanced.",
    brewingProcess: "Single decoction mash with German Pilsner malt. Fermented low and slow at 48 degrees for six weeks with a Bavarian lager yeast. Lagered for an additional four weeks for crystal clarity.",
    foodPairings: ["Grilled chicken", "Caesar salad", "Soft pretzels"],
    flavorProfile: { bitter: 2, sweet: 4, malty: 5, hoppy: 3, fruity: 2, roasty: 0 },
    featured: true,
  },
  {
    name: "Sour Bramble",
    slug: "sour-bramble",
    style: "Sour",
    abv: 5.1,
    ibu: 8,
    srm: 6,
    prices: { half: 5.0, pint: 8.0, flight: 3.5 },
    description: "A tart and fruity Berliner Weisse conditioned on blackberries and raspberries. Vibrant magenta in the glass with a pillowy white head.",
    tastingNotes: "Bright berry tartness hits first, followed by jammy sweetness and a lemony zing. Light and effervescent with a refreshingly sour finish. No lingering bitterness.",
    brewingProcess: "Kettle-soured with Lactobacillus for 48 hours to achieve a clean tartness. Fermented with a neutral ale yeast, then conditioned on whole blackberries and raspberries for two weeks. Lightly carbonated for a champagne-like sparkle.",
    foodPairings: ["Goat cheese salad", "Lemon tart", "Fresh fruit"],
    flavorProfile: { bitter: 1, sweet: 6, malty: 2, hoppy: 1, fruity: 9, roasty: 0 },
    featured: true,
  },
  {
    name: "Hefeweizen Sunrise",
    slug: "hefeweizen-sunrise",
    style: "Wheat",
    abv: 5.3,
    ibu: 14,
    srm: 5,
    prices: { half: 3.75, pint: 6.0, flight: 2.75 },
    description: "A traditional Bavarian wheat beer with a hazy golden pour and generous banana and clove aromatics. Unfiltered and naturally carbonated.",
    tastingNotes: "Banana bread and clove spice dominate the aroma. On the palate, soft wheat sweetness mingles with bubblegum esters. Light, creamy body with a gently spicy, effervescent finish.",
    brewingProcess: "Brewed with 60 percent malted wheat and 40 percent Pilsner malt. Open-fermented with a Bavarian Weizen yeast at warm temperatures to maximize ester production. Bottle-conditioned for natural carbonation.",
    foodPairings: ["Weisswurst", "Banana pancakes", "Light seafood"],
    flavorProfile: { bitter: 1, sweet: 5, malty: 4, hoppy: 1, fruity: 8, roasty: 0 },
  },
  {
    name: "Copper Ridge Porter",
    slug: "copper-ridge-porter",
    style: "Porter",
    abv: 5.8,
    ibu: 30,
    srm: 33,
    prices: { half: 4.0, pint: 6.5, flight: 2.75 },
    description: "A robust English-style porter with notes of toffee, brown bread, and a hint of dried fig. Deep brown with ruby highlights when held to the light.",
    tastingNotes: "Toffee and caramel sweetness upfront, transitioning to toasty brown bread and a whisper of dried fruit. Medium body with restrained roast and a clean, balanced finish.",
    brewingProcess: "Brewed with a complex grist of pale, brown, chocolate, and crystal malts. English ale yeast fermentation at moderate temperatures. Conditioned for three weeks for a smooth, integrated flavor.",
    foodPairings: ["BBQ ribs", "Mushroom risotto", "Pecan pie"],
    flavorProfile: { bitter: 4, sweet: 6, malty: 8, hoppy: 2, fruity: 3, roasty: 6 },
  },
  {
    name: "Haze Chaser NEIPA",
    slug: "haze-chaser-neipa",
    style: "IPA",
    abv: 7.2,
    ibu: 45,
    srm: 8,
    prices: { half: 5.0, pint: 8.0, flight: 3.5 },
    description: "A juicy, hazy New England IPA bursting with tropical fruit flavors. Oats and wheat create a pillowy body, while a massive dry-hop delivers mango and passionfruit.",
    tastingNotes: "Intense mango, passionfruit, and peach on the nose. Velvety smooth body with a creamy mouthfeel. Soft bitterness that fades into a juicy, lingering tropical sweetness.",
    brewingProcess: "Mashed with a high proportion of oats and wheat for haze and body. Biotransformation dry-hopping with Galaxy and Mosaic during active fermentation. A second dry-hop post-fermentation for maximum aroma.",
    foodPairings: ["Fish tacos", "Thai curry", "Mango salsa"],
    flavorProfile: { bitter: 4, sweet: 5, malty: 3, hoppy: 8, fruity: 9, roasty: 0 },
  },
  {
    name: "Kellerbier Tradition",
    slug: "kellerbier-tradition",
    style: "Lager",
    abv: 5.0,
    ibu: 25,
    srm: 7,
    prices: { half: 3.5, pint: 5.5, flight: 2.5 },
    description: "An unfiltered Franconian cellar beer with a rustic, grainy character. Slightly hazy with a noble hop spiciness and a round, malty backbone.",
    tastingNotes: "Bready, grainy malt with a touch of honey sweetness. Herbal and spicy hop notes from Hallertau Mittelfruh. Lightly yeasty with a soft, round finish.",
    brewingProcess: "Decoction mashed with Munich and Pilsner malts. Fermented and lagered in traditional open vessels. Left unfiltered for a rustic, full-flavored character.",
    foodPairings: ["Bratwurst", "Potato soup", "Aged Gouda"],
    flavorProfile: { bitter: 3, sweet: 4, malty: 6, hoppy: 4, fruity: 2, roasty: 1 },
  },
  {
    name: "Raspberry Gose",
    slug: "raspberry-gose",
    style: "Sour",
    abv: 4.5,
    ibu: 5,
    srm: 4,
    prices: { half: 4.5, pint: 7.0, flight: 3.0 },
    description: "A refreshing German-style Gose with sea salt, coriander, and a generous addition of fresh raspberries. Blush pink with a tart, thirst-quenching character.",
    tastingNotes: "Bright raspberry tartness balanced by a subtle salinity. Coriander adds a lemony spice. Light, crisp, and incredibly refreshing with a clean, dry finish.",
    brewingProcess: "Brewed with wheat and Pilsner malt, kettle-soured to a gentle tartness. Sea salt and cracked coriander added in the boil. Conditioned on fresh raspberries for ten days.",
    foodPairings: ["Ceviche", "Greek salad", "Key lime pie"],
    flavorProfile: { bitter: 1, sweet: 5, malty: 2, hoppy: 0, fruity: 8, roasty: 0 },
  },
  {
    name: "Smoky Mountain Porter",
    slug: "smoky-mountain-porter",
    style: "Porter",
    abv: 6.2,
    ibu: 28,
    srm: 35,
    prices: { half: 4.5, pint: 7.0, flight: 3.0 },
    description: "A smoked porter brewed with beechwood-smoked malt for a campfire-like warmth. Dark and mysterious with layers of smoke, chocolate, and earthy spice.",
    tastingNotes: "Campfire smoke and dark chocolate blend seamlessly. Underneath, earthy spice and a touch of dried cherry. Full body with a long, warming, smoky finish.",
    brewingProcess: "Blended grist of smoked malt, chocolate malt, and pale malt. German ale yeast fermentation. Extended cold conditioning to mellow the smoke and integrate the malt complexity.",
    foodPairings: ["Smoked brisket", "Gruyere cheese", "S'mores"],
    flavorProfile: { bitter: 3, sweet: 5, malty: 7, hoppy: 1, fruity: 2, roasty: 8 },
  },
];

export const beerStyles = ["IPA", "Stout", "Lager", "Sour", "Wheat", "Porter"] as const;
export type BeerStyle = typeof beerStyles[number];
