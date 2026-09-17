export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <div className="mb-3 flex items-center gap-2 text-lg font-bold text-white">
              <span>🗻</span>
              <span>
                Tokyo<span className="text-rose-500">Go</span>
              </span>
            </div>
            <p className="text-sm text-slate-400">
              Prebuilt 7-day Tokyo trip packages, curated by local experts. Explore the
              city without the planning stress.
            </p>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-white">
              Explore
            </h3>
            <ul className="space-y-2 text-sm">
              <li>All 7-Day Packages</li>
              <li>Tokyo Attractions</li>
              <li>Family Trips</li>
              <li>Luxury Experiences</li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-white">
              Support
            </h3>
            <ul className="space-y-2 text-sm">
              <li>Help Center</li>
              <li>Cancellation Policy</li>
              <li>Contact Us</li>
              <li>Travel Advisories</li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-white">
              Company
            </h3>
            <ul className="space-y-2 text-sm">
              <li>About TokyoGo</li>
              <li>Careers</li>
              <li>Partner With Us</li>
              <li>Press</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-slate-800 pt-6 text-center text-xs text-slate-500">
          This is a demo travel showcase built for portfolio purposes and is not an
          actual booking service. Sample itineraries only.
        </div>
      </div>
    </footer>
  );
}
