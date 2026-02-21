export interface FAQItem {
  question: string;
  answer: string;
}

export const faqItems: FAQItem[] = [
  {
    question: "How long does a brewery tour last?",
    answer: "Our standard tour runs approximately 45 minutes and covers the full brewing process from milling to packaging. Each tour includes three tasting samples of beers pulled directly from our conditioning tanks.",
  },
  {
    question: "Do I need to make a reservation for the tour?",
    answer: "Walk-ins are welcome for our regular Saturday tours, but we recommend arriving 15 minutes early as space is limited to 20 guests per session. Special event tours and private group tours should be reserved in advance.",
  },
  {
    question: "Is the taproom family-friendly?",
    answer: "Yes. Children are welcome in the taproom and on the patio during daytime hours. We offer a selection of house-made sodas and non-alcoholic beverages. The patio has a small play area for young visitors.",
  },
  {
    question: "Can I buy beer to take home?",
    answer: "Absolutely. We offer crowler fills of any beer on tap and sell four-packs of our core lineup in cans. Limited releases are available in cans while supplies last. Growler fills are also available if you bring your own clean growler.",
  },
  {
    question: "Do you serve food at the taproom?",
    answer: "We have a small kitchen offering a rotating menu of flatbreads, soft pretzels, cheese boards, and seasonal snacks designed to pair with our beers. On weekends, we often host food trucks on the patio.",
  },
  {
    question: "Are dogs allowed?",
    answer: "Well-behaved, leashed dogs are welcome on our outdoor patio. We keep water bowls by the entrance and occasionally have dog treats behind the bar. Dogs are not permitted inside the taproom or brewery for health and safety reasons.",
  },
];

export const brewingSteps = [
  {
    name: "Milling",
    description: "Whole barley grains are cracked open in our two-roller mill to expose the starchy interior. The husks remain intact to act as a natural filter bed during lautering.",
  },
  {
    name: "Mashing",
    description: "The cracked grain is mixed with hot water in our mash tun, where enzymes convert starches into fermentable sugars. Temperature rests at specific intervals control the body and sweetness of the final beer.",
  },
  {
    name: "Boiling",
    description: "The sweet liquid, called wort, is brought to a vigorous boil for 60 to 90 minutes. Hops are added at various stages for bitterness, flavor, and aroma. The boil also sterilizes the wort.",
  },
  {
    name: "Fermenting",
    description: "Cooled wort is transferred to stainless steel fermenters where yeast is pitched. Over one to two weeks, yeast consumes the sugars and produces alcohol, carbon dioxide, and the complex flavors that define each style.",
  },
  {
    name: "Conditioning",
    description: "After primary fermentation, the beer is cold-conditioned for days to weeks depending on the style. This period allows flavors to meld, harsh notes to mellow, and the beer to clarify naturally.",
  },
  {
    name: "Packaging",
    description: "The finished beer is carbonated to the target level and packaged into kegs for the taproom, cans for retail, or crowlers for takeaway. Every batch is tasted by our team before it leaves the brewery.",
  },
];
