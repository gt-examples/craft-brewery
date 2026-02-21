"use client";

import { useState } from "react";
import { T } from "gt-next";
import { DateTime, Plural, Num, Branch } from "gt-next/client";
import { events, type BreweryEvent } from "@/data/events";

export default function EventCalendar() {
  const [monthOffset, setMonthOffset] = useState(0);
  const baseDate = new Date(2026, 2, 1); // March 2026
  const currentMonth = new Date(baseDate.getFullYear(), baseDate.getMonth() + monthOffset, 1);
  const monthStart = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
  const monthEnd = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0);

  const filtered = events.filter((e) => {
    const d = new Date(e.date);
    return d >= monthStart && d <= monthEnd;
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => setMonthOffset(monthOffset - 1)}
          className="text-stone-400 hover:text-amber-400 transition-colors p-2"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <h2 className="text-xl font-bold text-stone-200">
          <DateTime>{currentMonth}</DateTime>
        </h2>
        <button
          onClick={() => setMonthOffset(monthOffset + 1)}
          className="text-stone-400 hover:text-amber-400 transition-colors p-2"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>

      <T>
        <p className="text-stone-400 text-sm mb-6">
          <Plural
            n={filtered.length}
            singular={<><Num>{filtered.length}</Num> upcoming event</>}
            plural={<><Num>{filtered.length}</Num> upcoming events</>}
            zero={<>No events this month</>}
          />
        </p>
      </T>

      <div className="space-y-4">
        {filtered.map((event, i) => (
          <EventCard key={i} event={event} />
        ))}
      </div>
    </div>
  );
}

function EventCard({ event }: { event: BreweryEvent }) {
  const date = new Date(event.date + "T" + event.time);

  return (
    <div className="bg-stone-800 rounded-lg p-6">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div className="flex-1">
          <T>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xs font-medium uppercase tracking-wider px-2 py-1 rounded bg-amber-900/50 text-amber-400">
                <Branch
                  branch={event.type}
                  trivia={<>Trivia</>}
                  music={<>Live Music</>}
                  release={<>Beer Release</>}
                  tour={<>Brewery Tour</>}
                />
              </span>
              <h3 className="text-stone-200 font-bold">{event.name}</h3>
            </div>
            <p className="text-stone-400 text-sm mb-2">{event.description}</p>
          </T>
        </div>
        <div className="text-right flex-shrink-0">
          <div className="text-amber-400 font-medium">
            <DateTime
              options={{ month: "short", day: "numeric" }}
            >
              {date}
            </DateTime>
          </div>
          <div className="text-stone-400 text-sm">
            <DateTime
              options={{ hour: "numeric", minute: "2-digit" }}
            >
              {date}
            </DateTime>
          </div>
        </div>
      </div>
    </div>
  );
}
