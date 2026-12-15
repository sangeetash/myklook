import { Link, NavLink } from "react-router-dom";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm font-medium transition-colors hover:text-rose-600 ${
    isActive ? "text-rose-600" : "text-slate-600"
  }`;

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" data-testid="nav-logo" className="flex items-center gap-2">
          <span className="text-2xl">🗻</span>
          <span className="text-xl font-extrabold tracking-tight text-slate-900">
            Tokyo<span className="text-rose-600">Go</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-8 sm:flex">
          <NavLink to="/" className={linkClass} data-testid="nav-home" end>
            Home
          </NavLink>
          <NavLink to="/packages" className={linkClass} data-testid="nav-packages">
            7-Day Packages
          </NavLink>
          <NavLink to="/places" className={linkClass} data-testid="nav-places">
            Places
          </NavLink>
        </nav>
        <Link
          to="/packages"
          data-testid="nav-book-cta"
          className="rounded-full bg-rose-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-rose-700"
        >
          Book a Trip
        </Link>
      </div>
    </header>
  );
}
