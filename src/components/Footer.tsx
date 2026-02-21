import { T } from "gt-next";

export default function Footer() {
  return (
    <footer className="bg-stone-950 border-t border-amber-900/20 py-10 mt-auto">
      <div className="max-w-6xl mx-auto px-4">
        <T>
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-amber-400 font-bold mb-3">Copperline Brewing Co.</h3>
              <p className="text-stone-400 text-sm leading-relaxed">
                Handcrafted beers brewed with passion in small batches. Visit our taproom and experience the craft.
              </p>
            </div>
            <div>
              <h3 className="text-amber-400 font-bold mb-3">Taproom Hours</h3>
              <div className="text-stone-400 text-sm space-y-1">
                <p>Monday - Thursday: 3:00 PM - 10:00 PM</p>
                <p>Friday: 2:00 PM - 11:00 PM</p>
                <p>Saturday: 12:00 PM - 11:00 PM</p>
                <p>Sunday: 12:00 PM - 8:00 PM</p>
              </div>
            </div>
            <div>
              <h3 className="text-amber-400 font-bold mb-3">Resources</h3>
              <div className="text-stone-400 text-sm space-y-1">
                <p><a href="https://www.brewersassociation.org/" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">Brewers Association</a></p>
                <p><a href="https://www.craftbeer.com/" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">CraftBeer.com</a></p>
                <p><a href="https://www.bjcp.org/style/2021/beer/" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">BJCP Style Guidelines</a></p>
                <p><a href="https://learn.kegerator.com/beer-styles/" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">Beer Style Guide</a></p>
              </div>
            </div>
          </div>
        </T>
        <div className="border-t border-stone-800 pt-6">
          <T>
            <p className="text-stone-500 text-xs text-center">
              This is an example application built with General Translation to demonstrate internationalization. It is not a real brewery or service.
            </p>
          </T>
        </div>
      </div>
    </footer>
  );
}
