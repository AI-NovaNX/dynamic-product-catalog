import { useMemo } from "react";
import { useLoaderData, useSearchParams } from "react-router-dom";
import catalogData from "../data/catalog.json";
import { Breadcrumb } from "../components/layout/Breadcrumb";
import { Header } from "../components/layout/Header";
import { FilterPanel } from "../components/filters/FilterPanel";
import { ProductGrid } from "../components/products/ProductGrid";
import { getCatalogView } from "../utils/catalog";

export async function catalogLoader() {
  await new Promise((resolve) => setTimeout(resolve, 350));
  return catalogData;
}

export function CatalogPage() {
  const data = useLoaderData();
  const [searchParams, setSearchParams] = useSearchParams();
  const view = useMemo(() => getCatalogView(data, searchParams), [data, searchParams]);

  function handleCategoryChange(event) {
    const category = event.target.value;
    setSearchParams(category ? { category } : {}, { replace: true });
  }
  function handleSubcategoryChange(event) {
    const next = new URLSearchParams();
    if (view.categoryId) next.set("category", view.categoryId);
    if (event.target.value) next.set("subcategory", event.target.value);
    setSearchParams(next, { replace: true });
  }
  function handleBrandChange(event) {
    const next = new URLSearchParams();
    next.set("category", view.categoryId);
    next.set("subcategory", view.subcategoryId);
    if (event.target.value) next.set("brand", event.target.value);
    setSearchParams(next, { replace: true });
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-700">
      <Header />
      <main>
        <section className="border-b border-slate-200 bg-white"><div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10"><p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-violet-600">Explore the collection</p><h1 className="max-w-3xl text-4xl font-black tracking-[-0.04em] text-slate-950 sm:text-5xl">Find the right product,<br className="hidden sm:block" /> without the noise.</h1><p className="mt-5 max-w-2xl text-base leading-7 text-slate-500 sm:text-lg">Browse a focused selection of technology, apparel, and everyday essentials from brands you trust.</p></div></section>
        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
          <Breadcrumb category={view.category} subcategory={view.subcategory} brand={view.brand} />
          <div className="mt-6"><FilterPanel data={data} view={view} onCategoryChange={handleCategoryChange} onSubcategoryChange={handleSubcategoryChange} onBrandChange={handleBrandChange} onReset={() => setSearchParams({}, { replace: true })} /></div>
          <div className="mt-10"><ProductGrid products={view.products} data={data} /></div>
        </div>
      </main>
      <footer className="mt-10 border-t border-slate-200 bg-white"><div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-7 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10"><p>© 2026 Dynamic Product Catalog.</p><p>Built for simple, intentional shopping.</p></div></footer>
    </div>
  );
}
