"use client";

import { TaxSummaryCard } from "./tax-summary-card";
import { SavingsBanner } from "./savings-banner";
import { HoldingsTable } from "./holdings-table";

import { useTaxHarvesting } from "../../hooks/use-tax-harvesting";

export function DashboardShell() {
  const {
    holdings,
    loading,
    selectedIds,
    summary,
    toggle,
    toggleAll,
  } = useTaxHarvesting();

  if (loading) {
    return (
      <div className="p-8">
        Loading...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">
          Tax Loss Harvesting
        </h1>

        <p className="text-sm text-slate-500">
          Select holdings to simulate harvesting and
          estimate potential tax savings.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <TaxSummaryCard
          title="Pre Harvesting"
          stcg={summary.preStcg}
          ltcg={summary.preLtcg}
          realised={summary.preRealised}
        />

        <TaxSummaryCard
          title="After Harvesting"
          stcg={summary.postStcg}
          ltcg={summary.postLtcg}
          realised={summary.postRealised}
          dark
        />
      </div>

      <SavingsBanner
        savings={summary.savings}
      />

      <HoldingsTable
        holdings={holdings}
        selectedIds={selectedIds}
        onSelectionChange={(ids) => {
          const current =
            new Set(selectedIds);

          const next =
            new Set(ids);

          holdings.forEach(
            (item) => {
              const wasSelected =
                current.has(item.id);

              const shouldSelect =
                next.has(item.id);

              if (
                wasSelected !==
                shouldSelect
              ) {
                toggle(item.id);
              }
            }
          );
        }}
      />
    </div>
  );
}