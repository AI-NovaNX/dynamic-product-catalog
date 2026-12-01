import { Link, useRouteError } from "react-router-dom";

export function ErrorPage() {
  const error = useRouteError();
  return <main className="grid min-h-screen place-items-center bg-slate-50 p-6 text-center"><div><p className="text-sm font-bold uppercase tracking-widest text-violet-600">Something went wrong</p><h1 className="mt-2 text-4xl font-black text-slate-950">Catalog unavailable</h1><p className="mt-3 text-slate-500">{error?.statusText || error?.message || "Please try again."}</p><Link to="/" className="mt-6 inline-block rounded-xl bg-violet-600 px-5 py-3 font-semibold text-white">Return home</Link></div></main>;
}
