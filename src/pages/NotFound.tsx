import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col items-center px-4 py-24 text-center">
      <div className="text-6xl">🗾</div>
      <h1 className="mt-4 text-2xl font-extrabold text-slate-900">Page not found</h1>
      <p className="mt-2 text-slate-500">
        Looks like this page took a wrong turn somewhere in Tokyo.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-full bg-rose-600 px-6 py-3 text-sm font-bold text-white hover:bg-rose-700"
      >
        Back to Home
      </Link>
    </div>
  );
}
