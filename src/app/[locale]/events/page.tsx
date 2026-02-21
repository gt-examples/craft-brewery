import { T } from "gt-next";
import EventCalendar from "@/components/EventCalendar";

export default function EventsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <T>
        <h1 className="text-3xl font-bold text-stone-100 mb-2">Events</h1>
        <p className="text-stone-400 mb-8">
          Trivia nights, live music, beer releases, and brewery tours. There is always something happening at Copperline.
        </p>
      </T>
      <EventCalendar />
    </div>
  );
}
