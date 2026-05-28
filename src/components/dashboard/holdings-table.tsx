"use client";

import { Holding } from "../../types/holding";

interface Props {
  holdings: Holding[];
  selectedIds: string[];
  onSelectionChange: (
    ids: string[]
  ) => void;
}

export function HoldingsTable({
  holdings,
  selectedIds,
  onSelectionChange,
}: Props) {
  function toggle(id: string) {
    if (
      selectedIds.includes(id)
    ) {
      onSelectionChange(
        selectedIds.filter(
          (x) => x !== id
        )
      );
    } else {
      onSelectionChange([
        ...selectedIds,
        id,
      ]);
    }
  }

  return (
    <div className="overflow-x-auto rounded-xl border bg-white">
      <table className="w-full min-w-[1100px]">
        <thead>
          <tr className="border-b text-sm">
            <th className="p-4 text-left">
              <input
                type="checkbox"
                checked={
                  holdings.length > 0 &&
                  selectedIds.length ===
                    holdings.length
                }
                onClick={(e) =>
                  e.stopPropagation()
                }
                onChange={() =>
                  onSelectionChange(
                    selectedIds.length ===
                      holdings.length
                      ? []
                      : holdings.map(
                          (item) =>
                            item.id
                        )
                  )
                }
              />
            </th>

            <th className="text-left">
              Asset
            </th>

            <th className="text-left">
              Holdings / Avg Buy
            </th>

            <th className="text-right">
              Current Price
            </th>

            <th className="text-right">
              STCG
            </th>

            <th className="text-right">
              LTCG
            </th>

            <th className="pr-4 text-right">
              Amount to Sell
            </th>
          </tr>
        </thead>

        <tbody>
          {holdings.map(
            (item) => (
              <tr
                key={item.id}
                className="border-b"
              >
                <td className="p-4">
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(
                      item.id
                    )}
                    onClick={(e) =>
                      e.stopPropagation()
                    }
                    onChange={() =>
                      toggle(item.id)
                    }
                  />
                </td>

                <td
                  onClick={() =>
                    toggle(item.id)
                  }
                  className="cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={item.logo}
                      alt={item.symbol}
                      className="h-8 w-8 rounded-full"
                    />

                    <div>
                      <div className="font-medium">
                        {item.name}
                      </div>

                      <div className="text-sm text-slate-500">
                        {item.symbol}
                      </div>
                    </div>
                  </div>
                </td>

                <td>
                  <div>
                    {item.totalHolding}
                  </div>

                  <div className="text-sm text-slate-500">
                    Avg ₹
                    {item.averageBuyPrice}
                  </div>
                </td>

                <td className="text-right">
                  ₹
                  {item.currentPrice.toLocaleString()}
                </td>

                <td className="text-right">
                  ₹
                  {item.shortTermGain.toLocaleString()}
                </td>

                <td className="text-right">
                  ₹
                  {item.longTermGain.toLocaleString()}
                </td>

                <td className="pr-4 text-right">
                  {selectedIds.includes(
                    item.id
                  )
                    ? item.totalHolding
                    : "--"}
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
}