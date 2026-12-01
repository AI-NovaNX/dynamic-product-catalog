import { ShoppingBag } from "lucide-react";

export function Header() {
  return (
    <header className="border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
        <a className="flex items-center gap-3" href="/" aria-label="Folio home">
          <span className="grid size-10 place-items-center rounded-xl bg-violet-600 text-white shadow-lg shadow-violet-200"><ShoppingBag aria-hidden="true" size={20} strokeWidth={2.25} /></span>
          <span><span className="block text-lg font-bold tracking-tight text-slate-950">Folio</span><span className="block text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-slate-400">Product catalog</span></span>
        </a>
        <span className="hidden rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-500 sm:block">Curated essentials</span>
      </div>
    </header>
  );
}
