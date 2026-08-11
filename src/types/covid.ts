export interface GlobalStats {
  cases: number;
  casesDelta: number;
  fatalities: number;
  fatalitiesDelta: number;
  activeCases: number;
  recoveries: number;
}

export interface CountryData {
  code: string;
  name: string;
  totalCases: number;
  casesDelta: number;
  activeCases: number;
  fatalities: number;
  fatalitiesDelta: number;
  fatalityRate: number;
  population: number;
  spreadPercent: number;
  growthPercent: number;
}

export interface GrowthData {
  code: string;
  name: string;
  growth: number;
  percent: number;
}

export interface TrendPoint {
  date: string;
  cases: number;
  formatted: string;
}

export interface CovidDataset {
  lastUpdated: string;
  global: GlobalStats;
  countries: CountryData[];
  recentGrowth: GrowthData[];
  trendTimeline: TrendPoint[];
}
