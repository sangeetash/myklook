import { Link } from "react-router-dom";
import type { Package } from "../data/packages";

export default function PackageCard({ pkg }: { pkg: Package }) {
  const discount = Math.round(
    ((pkg.originalPrice - pkg.price) / pkg.originalPrice) * 100
  );

  return (
    <Link
      to={`/packages/${pkg.id}`}
      data-testid="package-card"
      data-package-id={pkg.id}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
    >
      <div
        className={`relative flex h-44 items-center justify-center bg-gradient-to-br ${pkg.gradient}`}
      >
        <span className="text-6xl drop-shadow">{pkg.emoji}</span>
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2 py-1 text-xs font-semibold text-slate-700">
          {pkg.theme}
        </span>
        {discount > 0 && (
          <span className="absolute right-3 top-3 rounded-full bg-rose-600 px-2 py-1 text-xs font-bold text-white">
            -{discount}%
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-base font-bold text-slate-900 group-hover:text-rose-600">
          {pkg.name}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-slate-500">{pkg.tagline}</p>
        <div className="mt-3 flex items-center gap-1 text-sm text-amber-500">
          <span>★</span>
          <span className="font-semibold text-slate-700">{pkg.rating}</span>
          <span className="text-slate-400">({pkg.reviews.toLocaleString()})</span>
        </div>
        <div className="mt-1 text-xs font-medium text-slate-400">{pkg.duration}</div>
        <div className="mt-4 flex items-end justify-between">
          <div>
            {pkg.originalPrice > pkg.price && (
              <div className="text-xs text-slate-400 line-through">
                ${pkg.originalPrice}
              </div>
            )}
            <div data-testid="package-price" className="text-lg font-extrabold text-slate-900">
              ${pkg.price}
              <span className="text-xs font-normal text-slate-400"> / person</span>
            </div>
          </div>
          <span className="rounded-full bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-600 group-hover:bg-rose-600 group-hover:text-white">
            View Details
          </span>
        </div>
      </div>
    </Link>
  );
}
