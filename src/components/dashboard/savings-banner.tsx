import { formatCurrency } from "../../lib/formatters";

interface Props {
  savings: number;
}

export function SavingsBanner({
  savings,
}: Props) {
  if (savings <= 0) {
    return null;
  }

  return (
    <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
      <p className="text-sm text-emerald-700">
        Estimated tax savings
      </p>

      <p className="mt-1 text-2xl font-semibold text-emerald-700">
        {formatCurrency(savings)}
      </p>
    </div>
  );
}