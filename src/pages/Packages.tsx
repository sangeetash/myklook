import { useMemo, useState } from "react";
import { packages, themes } from "../data/packages";
import PackageCard from "../components/PackageCard";

export default function Packages() {
  const [activeTheme, setActiveTheme] = useState<(typeof themes)[number]>("All");

  const filtered = useMemo(
    () =>
      activeTheme === "All"
        ? packages
        : packages.filter((p) => p.theme === activeTheme),
    [activeTheme]
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900">
          7-Day Tokyo Packages
        </h1>
        <p className="mt-2 text-slate-500">
          {packages.length} handcrafted itineraries covering culture, food, family fun,
          and more.
        </p>
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        {themes.map((theme) => (
          <button
            key={theme}
            onClick={() => setActiveTheme(theme)}
            data-testid="theme-filter"
            data-theme={theme}
            aria-pressed={activeTheme === theme}
            className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors ${
              activeTheme === theme
                ? "border-rose-600 bg-rose-600 text-white"
                : "border-slate-200 bg-white text-slate-600 hover:border-rose-300 hover:text-rose-600"
            }`}
          >
            {theme}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="py-20 text-center text-slate-400">
          No packages found for this theme yet.
        </p>
      ) : (
        <div data-testid="package-grid" className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      )}
    </div>
  );
}
