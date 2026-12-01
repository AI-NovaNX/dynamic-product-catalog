import { RotateCcw, SlidersHorizontal } from "lucide-react";
import { SelectField } from "./SelectField";

export function FilterPanel({ data, view, onCategoryChange, onSubcategoryChange, onBrandChange, onReset }) {
  const hasFilters = Boolean(view.categoryId || view.subcategoryId || view.brandId);
  return (
    <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6" aria-label="Product filters">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5"><span className="grid size-9 place-items-center rounded-lg bg-violet-50 text-violet-600"><SlidersHorizontal size={17} aria-hidden="true" /></span><div><h2 className="font-bold text-slate-900">Refine your selection</h2><p className="text-xs text-slate-500">Choose each filter in order</p></div></div>
        <button type="button" onClick={onReset} disabled={!hasFilters} className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-violet-700 transition hover:bg-violet-50 focus:outline-none focus:ring-4 focus:ring-violet-100 disabled:cursor-not-allowed disabled:text-slate-300 disabled:hover:bg-transparent"><RotateCcw size={15} aria-hidden="true" />Reset filter</button>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <SelectField id="category" label="Main category" value={view.categoryId} options={data.categories} placeholder="Select a category" onChange={onCategoryChange} />
        <SelectField id="subcategory" label="Sub-category" value={view.subcategoryId} options={view.subcategories} placeholder="Select a sub-category" disabled={!view.categoryId} onChange={onSubcategoryChange} />
        <SelectField id="brand" label="Brand" value={view.brandId} options={view.brands} placeholder="Select a brand" disabled={!view.subcategoryId} onChange={onBrandChange} />
      </div>
    </aside>
  );
}
