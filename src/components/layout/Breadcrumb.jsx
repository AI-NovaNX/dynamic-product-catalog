import { ChevronRight, Home } from "lucide-react";

export function Breadcrumb({ category, subcategory, brand }) {
  const crumbs = [category?.name, subcategory?.name, brand?.name].filter(Boolean);
  return (
    <nav aria-label="breadcrumb" className="product-breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-sm font-medium text-slate-500">
        <li className="flex items-center gap-2 text-slate-400"><Home size={15} aria-hidden="true" /><span>All products</span></li>
        {crumbs.map((crumb, index) => (
          <li className="flex items-center gap-2" key={crumb} aria-current={index === crumbs.length - 1 ? "page" : undefined}>
            <ChevronRight size={14} className="text-slate-300" aria-hidden="true" />
            <span className={index === crumbs.length - 1 ? "text-violet-700" : ""}>{crumb}</span>
          </li>
        ))}
      </ol>
    </nav>
  );
}
