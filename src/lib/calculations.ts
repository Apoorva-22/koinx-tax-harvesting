import { Holding } from "../types/holding";
import { TaxSummary } from "../types/tax";
import { capitalGains } from "../mock/capital-gains";

function bucket(
  profits: number,
  losses: number
) {
  return {
    profits,
    losses,
    net: profits - losses,
  };
}

export function calculateTaxSummary(
  holdings: Holding[],
  selectedIds: string[]
): TaxSummary {
  const preStcg = bucket(
    capitalGains.stcg.profits,
    capitalGains.stcg.losses
  );

  const preLtcg = bucket(
    capitalGains.ltcg.profits,
    capitalGains.ltcg.losses
  );

  let stProfits =
    capitalGains.stcg.profits;

  let stLosses =
    capitalGains.stcg.losses;

  let ltProfits =
    capitalGains.ltcg.profits;

  let ltLosses =
    capitalGains.ltcg.losses;

  const selected =
    holdings.filter((item) =>
      selectedIds.includes(item.id)
    );

  selected.forEach((item) => {
    const st =
      item.shortTermGain;

    const lt =
      item.longTermGain;

    if (st >= 0) {
      stProfits -= st;
    } else {
      stLosses += Math.abs(st);
    }

    if (lt >= 0) {
      ltProfits -= lt;
    } else {
      ltLosses += Math.abs(lt);
    }
  });

  const postStcg =
    bucket(stProfits, stLosses);

  const postLtcg =
    bucket(ltProfits, ltLosses);

  const preRealised =
    preStcg.net +
    preLtcg.net;

  const postRealised =
    postStcg.net +
    postLtcg.net;

  const savings =
    preRealised >
    postRealised
      ? preRealised -
        postRealised
      : 0;

  return {
    preStcg,
    preLtcg,

    postStcg,
    postLtcg,

    preRealised,
    postRealised,

    savings,
  };
}