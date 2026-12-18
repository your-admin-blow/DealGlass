import { SORT_OPTIONS, isSortKey } from '../../lib/search';
import type { SortKey } from '../../lib/search';

interface Props {
  value: SortKey;
  onChange: (value: SortKey) => void;
}

export default function SortSelect({ value, onChange }: Props) {
  return (
    <label className="glass-strong inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm">
      <span className="font-semibold text-slate-600">Sort</span>
      <select
        value={value}
        onChange={(e) => {
          if (isSortKey(e.target.value)) onChange(e.target.value);
        }}
        className="bg-transparent font-medium text-slate-800 focus:outline-none"
      >
        {SORT_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}
