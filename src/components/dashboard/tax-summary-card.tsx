import { Card, CardContent } from "../../../components/ui/card";

import { formatCurrency } from "../../lib/formatters";

interface Bucket {
  profits: number;
  losses: number;
  net: number;
}

interface Props {
  title: string;

  stcg: Bucket;
  ltcg: Bucket;

  realised: number;

  dark?: boolean;
}

export function TaxSummaryCard({
  title,
  stcg,
  ltcg,
  realised,
  dark = false,
}: Props) {
  function cls(value: number) {
    if (value > 0) {
      return dark
        ? "text-emerald-300"
        : "text-emerald-600";
    }

    if (value < 0) {
      return dark
        ? "text-rose-300"
        : "text-red-500";
    }

    return "";
  }

  function Row(
    label: string,
    value: number
  ) {
    return (
      <div className="flex justify-between text-sm">
        <span>{label}</span>

        <span
          className={cls(value)}
        >
          {formatCurrency(value)}
        </span>
      </div>
    );
  }

  return (
    <Card
      className={
        dark
          ? "border-0 bg-slate-900 text-white shadow-sm"
          : "bg-white shadow-sm"
      }
    >
      <CardContent className="space-y-5 p-6">
        <h2 className="text-lg font-semibold">
          {title}
        </h2>

        <div className="space-y-2">
          <p className="font-medium">
            Short-term
          </p>

          {Row(
            "Profits",
            stcg.profits
          )}

          {Row(
            "Losses",
            -stcg.losses
          )}

          {Row("Net", stcg.net)}
        </div>

        <div className="space-y-2">
          <p className="font-medium">
            Long-term
          </p>

          {Row(
            "Profits",
            ltcg.profits
          )}

          {Row(
            "Losses",
            -ltcg.losses
          )}

          {Row("Net", ltcg.net)}
        </div>

        <div className="border-t pt-4 font-semibold">
          {Row(
            "Realised Capital Gains",
            realised
          )}
        </div>
      </CardContent>
    </Card>
  );
}