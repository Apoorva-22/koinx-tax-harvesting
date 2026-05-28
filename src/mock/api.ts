import { holdings } from "./holdings";

export async function fetchHoldings() {
  await new Promise((resolve) => setTimeout(resolve, 400));

  return holdings;
}