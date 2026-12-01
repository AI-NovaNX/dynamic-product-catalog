import { PackageSearch } from "lucide-react";
import { ProductCard } from "./ProductCard";

export function ProductGrid({ products, data }) {
  return (
    <section aria-labelledby="products-heading">
      <div className="mb-5 flex items-end justify-between gap-4"><div><p className="mb-1 text-xs font-bold uppercase tracking-[0.18em] text-violet-600">Our collection</p><h2 id="products-heading" className="text-2xl font-extrabold tracking-tight text-slate-950">Products for you</h2></div><p className="rounded-full bg-slate-100 px-3 py-1.5 text-sm font-semibold text-slate-600">{products.length} {products.length === 1 ? "item" : "items"}</p></div>
      {products.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{products.map((product) => <ProductCard key={product.id} product={product} data={data} />)}</div> : <div className="grid min-h-72 place-items-center rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center"><div><PackageSearch className="mx-auto mb-4 text-slate-300" size={44} aria-hidden="true" /><h3 className="font-bold text-slate-800">No products found</h3><p className="mt-1 text-sm text-slate-500">Try resetting your filters.</p></div></div>}
    </section>
  );
}
