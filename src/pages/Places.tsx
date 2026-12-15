import { places } from "../data/places";

export default function Places() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900">Top Tokyo Attractions</h1>
        <p className="mt-2 text-slate-500">
          The places featured across our prebuilt 7-day packages.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {places.map((place) => (
          <div
            key={place.id}
            data-testid="place-card"
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
          >
            <div
              className={`flex h-32 items-center justify-center bg-gradient-to-br ${place.gradient} text-5xl`}
            >
              {place.emoji}
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900">{place.name}</h3>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-500">
                  {place.category}
                </span>
              </div>
              <p className="mt-1 text-xs font-medium text-rose-500">{place.area}</p>
              <p className="mt-2 text-sm text-slate-500">{place.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
