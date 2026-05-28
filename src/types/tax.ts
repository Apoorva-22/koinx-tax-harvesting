export interface TaxBucket {
  profits: number;
  losses: number;
  net: number;
}

export interface TaxSummary {
  preStcg: TaxBucket;
  preLtcg: TaxBucket;

  postStcg: TaxBucket;
  postLtcg: TaxBucket;

  preRealised: number;
  postRealised: number;

  savings: number;
}