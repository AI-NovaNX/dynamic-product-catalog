import { ChevronDown } from "lucide-react";

export function SelectField({ id, label, value, options, disabled, placeholder, onChange }) {
  return (
    <div className="min-w-0 flex-1">
      <label className="mb-2 block text-sm font-semibold text-slate-700" htmlFor={id}>{label}</label>
      <div className="relative">
        <select className="h-12 w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 pr-10 text-sm font-medium text-slate-800 outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400" id={id} name={id} value={value} disabled={disabled} onChange={onChange}>
          <option value="">{placeholder}</option>
          {options.map((option) => <option key={option.id} value={option.id}>{option.name}</option>)}
        </select>
        <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
      </div>
    </div>
  );
}
