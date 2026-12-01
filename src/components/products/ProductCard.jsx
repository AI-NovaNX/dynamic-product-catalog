import { Laptop, Shirt, Smartphone, Sparkles } from "lucide-react";
import { findProductRelations, formatRupiah } from "../../utils/catalog";

const visuals = {
  Laptop: { icon: Laptop, gradient: "from-indigo-100 via-violet-50 to-white", color: "text-indigo-600" },
  Smartphone: { icon: Smartphone, gradient: "from-sky-100 via-cyan-50 to-white", color: "text-sky-600" },
  "Men's Tops": { icon: Shirt, gradient: "from-amber-100 via-orange-50 to-white", color: "text-amber-600" },
  Footwear: { icon: Sparkles, gradient: "from-rose-100 via-pink-50 to-white", color: "text-rose-600" },
};

export function ProductCard({ product, data }) {
  const { brand, subcategory, category } = findProductRelations(data, product);
  const visual = visuals[subcategory?.name] ?? visuals.Laptop;
  const Icon = visual.icon;
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-slate-200/70">
      <div className={`relative grid aspect-[4/3] place-items-center bg-gradient-to-br ${visual.gradient}`}>
        <span className={`grid size-20 place-items-center rounded-3xl bg-white/80 shadow-sm backdrop-blur transition duration-300 group-hover:scale-105 ${visual.color}`}><Icon size={38} strokeWidth={1.5} aria-hidden="true" /></span>
        <span className="absolute left-4 top-4 rounded-full bg-white/85 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-slate-600 shadow-sm backdrop-blur">{category?.name}</span>
      </div>
      <div className="p-5"><div className="mb-2 flex items-center gap-2 text-xs font-semibold text-violet-600"><span>{brand?.name}</span><span className="size-1 rounded-full bg-slate-300" aria-hidden="true" /><span className="text-slate-400">{subcategory?.name}</span></div><h3 className="min-h-12 text-lg font-bold leading-snug text-slate-900">{product.name}</h3><p className="mt-4 text-base font-extrabold tracking-tight text-slate-950">{formatRupiah(product.price)}</p></div>
    </article>
  );
}
