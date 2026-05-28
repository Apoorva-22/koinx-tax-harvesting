"use client";

import { useEffect, useMemo, useState } from "react";

import { fetchHoldings } from "../mock/api";
import { Holding } from "../types/holding";
import { calculateTaxSummary } from "../lib/calculations";

export function useTaxHarvesting() {
  const [holdings, setHoldings] = useState<Holding[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const data = await fetchHoldings();

      setHoldings(data);
      setLoading(false);
    }

    load();
  }, []);

  const summary = useMemo(() => {
    return calculateTaxSummary(
      holdings,
      selectedIds
    );
  }, [holdings, selectedIds]);

  function toggle(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  }

  function toggleAll() {
    if (selectedIds.length === holdings.length) {
      setSelectedIds([]);
      return;
    }

    setSelectedIds(
      holdings.map((item) => item.id)
    );
  }

  return {
    holdings,
    loading,
    selectedIds,
    summary,
    toggle,
    toggleAll,
  };
}