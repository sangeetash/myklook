import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { getPackageById, packages } from "../data/packages";

export default function PackageDetail() {
  const { id } = useParams();
  const pkg = getPackageById(id ?? "");
  const [activeDay, setActiveDay] = useState(1);
  const [travelers, setTravelers] = useState(2);
  const [booked, setBooked] = useState(false);

  if (!pkg) return <Navigate to="/packages" replace />;

  const day = pkg.itinerary.find((d) => d.day === activeDay) ?? pkg.itinerary[0];
  const related = packages.filter((p) => p.id !== pkg.id).slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className={`bg-gradient-to-br ${pkg.gradient} text-white`}>
        <div className="mx-auto max-w-6xl px-4 py-14">
          <Link to="/packages" className="text-sm font-medium text-white/80 hover:text-white">
            ← Back to all packages
          </Link>
          <div className="mt-4 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-6xl backdrop-blur">
              {pkg.emoji}
            </div>
            <div>
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
                {pkg.theme}
              </span>
              <h1 data-testid="package-title" className="mt-2 text-3xl font-extrabold sm:text-4xl">{pkg.name}</h1>
              <p className="mt-1 text-white/90">{pkg.tagline}</p>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
                <span>★ {pkg.rating} ({pkg.reviews.toLocaleString()} reviews)</span>
                <span>·</span>
                <span data-testid="package-duration">{pkg.duration}</span>
                <span>·</span>
                <span>{pkg.groupSize}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-12 lg:grid-cols-3">
        {/* Main content */}
        <div className="lg:col-span-2">
          <section className="mb-10">
            <h2 className="mb-4 text-xl font-extrabold text-slate-900">Highlights</h2>
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {pkg.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2 rounded-lg bg-slate-50 p-3 text-sm text-slate-700"
                >
                  <span className="text-rose-500">✓</span>
                  {h}
                </li>
              ))}
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="mb-4 text-xl font-extrabold text-slate-900">
              Day-by-Day Itinerary
            </h2>
            <div className="mb-4 flex flex-wrap gap-2">
              {pkg.itinerary.map((d) => (
                <button
                  key={d.day}
                  onClick={() => setActiveDay(d.day)}
                  data-testid="day-tab"
                  data-day={d.day}
                  aria-pressed={activeDay === d.day}
                  className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors ${
                    activeDay === d.day
                      ? "border-rose-600 bg-rose-600 text-white"
                      : "border-slate-200 bg-white text-slate-600 hover:border-rose-300"
                  }`}
                >
                  Day {d.day}
                </button>
              ))}
            </div>
            <div data-testid="itinerary-panel" data-active-day={day.day} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900">
                Day {day.day}: {day.title}
              </h3>
              <p className="mt-1 text-sm text-slate-500">{day.summary}</p>
              <ol className="mt-5 space-y-5 border-l-2 border-rose-100 pl-5">
                {day.stops.map((stop, i) => (
                  <li key={i} className="relative">
                    <span className="absolute -left-[27px] top-1 h-3 w-3 rounded-full bg-rose-500" />
                    <div className="text-xs font-bold uppercase tracking-wide text-rose-600">
                      {stop.time}
                    </div>
                    <div className="font-semibold text-slate-900">{stop.title}</div>
                    <div className="text-sm text-slate-500">{stop.description}</div>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div>
              <h2 className="mb-3 text-lg font-extrabold text-slate-900">
                What's Included
              </h2>
              <ul className="space-y-2 text-sm text-slate-600">
                {pkg.included.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-emerald-500">●</span> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="mb-3 text-lg font-extrabold text-slate-900">
                Not Included
              </h2>
              <ul className="space-y-2 text-sm text-slate-600">
                {pkg.excluded.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-slate-400">●</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        {/* Booking sidebar */}
        <aside className="lg:col-span-1">
          <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-md">
            <div className="flex items-end gap-2">
              {pkg.originalPrice > pkg.price && (
                <span className="text-sm text-slate-400 line-through">
                  ${pkg.originalPrice}
                </span>
              )}
              <span className="text-3xl font-extrabold text-slate-900">
                ${pkg.price}
              </span>
              <span className="text-sm text-slate-400">/ person</span>
            </div>

            <label className="mt-5 block text-sm font-semibold text-slate-700">
              Travelers
            </label>
            <div className="mt-1 flex items-center gap-3">
              <button
                onClick={() => setTravelers((t) => Math.max(1, t - 1))}
                data-testid="travelers-decrement"
                className="h-9 w-9 rounded-full border border-slate-300 text-lg font-bold text-slate-600 hover:bg-slate-50"
              >
                −
              </button>
              <span data-testid="travelers-count" className="w-8 text-center font-semibold">{travelers}</span>
              <button
                onClick={() => setTravelers((t) => Math.min(12, t + 1))}
                data-testid="travelers-increment"
                className="h-9 w-9 rounded-full border border-slate-300 text-lg font-bold text-slate-600 hover:bg-slate-50"
              >
                +
              </button>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm">
              <span className="text-slate-500">Total</span>
              <span data-testid="total-price" className="text-lg font-extrabold text-slate-900">
                ${(pkg.price * travelers).toLocaleString()}
              </span>
            </div>

            {booked ? (
              <div data-testid="booking-confirmation" className="mt-4 rounded-lg bg-emerald-50 p-3 text-center text-sm font-semibold text-emerald-700">
                🎉 Request received! This is a demo — no real booking was made.
              </div>
            ) : (
              <button
                onClick={() => setBooked(true)}
                data-testid="reserve-button"
                className="mt-4 w-full rounded-full bg-rose-600 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-rose-700"
              >
                Reserve This Package
              </button>
            )}
            <p className="mt-3 text-center text-xs text-slate-400">
              Free cancellation up to 48 hours before the trip
            </p>
          </div>
        </aside>
      </div>

      {/* Related */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="mb-6 text-xl font-extrabold text-slate-900">
          You Might Also Like
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {related.map((r) => (
            <Link
              key={r.id}
              to={`/packages/${r.id}`}
              data-testid="related-package"
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md"
            >
              <div
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${r.gradient} text-2xl`}
              >
                {r.emoji}
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900">{r.name}</div>
                <div className="text-xs text-slate-400">
                  ${r.price} · {r.duration}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
