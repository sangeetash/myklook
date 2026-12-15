import { Link } from "react-router-dom";
import { packages } from "../data/packages";
import { places } from "../data/places";
import PackageCard from "../components/PackageCard";

export default function Home() {
  const featured = packages.slice(0, 3);
  const featuredPlaces = places.slice(0, 8);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-rose-600 via-red-500 to-orange-400 text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-rose-100">
            Tokyo, Japan
          </p>
          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">
            7 Days in Tokyo, Perfectly Planned
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-rose-50">
            Prebuilt itineraries covering the temples, neon streets, food, and culture
            of Tokyo — just pick a package and go.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/packages"
              className="rounded-full bg-white px-6 py-3 text-sm font-bold text-rose-600 shadow-lg transition hover:bg-rose-50"
            >
              Browse 7-Day Packages
            </Link>
            <Link
              to="/places"
              className="rounded-full border border-white/60 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
            >
              Explore Top Places
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              ["6", "Curated Packages"],
              ["12+", "Iconic Attractions"],
              ["4.8★", "Average Rating"],
              ["5,000+", "Happy Travelers"],
            ].map(([stat, label]) => (
              <div
                key={label}
                data-testid="stat-card"
                data-stat-label={label}
                className="rounded-xl bg-white/10 p-4 backdrop-blur"
              >
                <div className="text-2xl font-extrabold">{stat}</div>
                <div className="text-xs text-rose-50">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Packages */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">
              Popular 7-Day Tokyo Packages
            </h2>
            <p className="mt-1 text-slate-500">
              All-inclusive itineraries, ready to book.
            </p>
          </div>
          <Link
            to="/packages"
            className="hidden text-sm font-semibold text-rose-600 hover:underline sm:block"
          >
            See all packages →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      </section>

      {/* Why book with us */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-8 text-center text-2xl font-extrabold text-slate-900">
            Why Book Your Tokyo Trip With Us
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              {
                icon: "🗺️",
                title: "Day-by-Day Itineraries",
                desc: "Every package is mapped out hour by hour, so you never waste a moment.",
              },
              {
                icon: "💴",
                title: "Transparent Pricing",
                desc: "See exactly what's included — no hidden fees or surprise costs.",
              },
              {
                icon: "🧑‍🤝‍🧑",
                title: "Local Expert Guides",
                desc: "Travel with guides who know Tokyo's hidden gems, not just the guidebook spots.",
              },
            ].map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-slate-100 bg-slate-50 p-6 text-center"
              >
                <div className="mb-3 text-4xl">{f.icon}</div>
                <h3 className="mb-2 font-bold text-slate-900">{f.title}</h3>
                <p className="text-sm text-slate-500">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Places */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">
              Top Tokyo Attractions
            </h2>
            <p className="mt-1 text-slate-500">Featured in our 7-day packages.</p>
          </div>
          <Link
            to="/places"
            className="hidden text-sm font-semibold text-rose-600 hover:underline sm:block"
          >
            See all places →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {featuredPlaces.map((place) => (
            <div
              key={place.id}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
            >
              <div
                className={`flex h-24 items-center justify-center bg-gradient-to-br ${place.gradient} text-3xl`}
              >
                {place.emoji}
              </div>
              <div className="p-3">
                <div className="text-sm font-bold text-slate-900">{place.name}</div>
                <div className="text-xs text-slate-400">{place.area}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-900 py-16 text-center text-white">
        <h2 className="text-2xl font-extrabold">Ready to Explore Tokyo?</h2>
        <p className="mt-2 text-slate-300">
          Choose a prebuilt 7-day package and start your adventure.
        </p>
        <Link
          to="/packages"
          className="mt-6 inline-block rounded-full bg-rose-600 px-6 py-3 text-sm font-bold text-white shadow-lg hover:bg-rose-700"
        >
          View All Packages
        </Link>
      </section>
    </div>
  );
}
