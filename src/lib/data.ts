import { CovidDataset } from '../types/covid';

export const SNAPSHOT_DATA: CovidDataset = {
  lastUpdated: "31.05.20 • 23:59 GMT",
  global: {
    cases: 6150482,
    casesDelta: 124102,
    fatalities: 370506,
    fatalitiesDelta: 4084,
    activeCases: 3045430,
    recoveries: 2734546
  },
  countries: [
    { code: "USA", name: "United States", totalCases: 1816820, casesDelta: 23290, activeCases: 1176025, fatalities: 105557, fatalitiesDelta: 1015, fatalityRate: 5.81, population: 331000000, spreadPercent: 0.56, growthPercent: 1.30 },
    { code: "Brz", name: "Brazil", totalCases: 498440, casesDelta: 30102, activeCases: 268771, fatalities: 28834, fatalitiesDelta: 890, fatalityRate: 5.78, population: 212557000, spreadPercent: 0.24, growthPercent: 6.43 },
    { code: "Rus", name: "Russia", totalCases: 396575, casesDelta: 8952, activeCases: 224534, fatalities: 4555, fatalitiesDelta: 138, fatalityRate: 1.15, population: 145900000, spreadPercent: 0.27, growthPercent: 2.31 },
    { code: "Spa", name: "Spain", totalCases: 286308, casesDelta: 664, activeCases: 62504, fatalities: 27125, fatalitiesDelta: 4, fatalityRate: 9.47, population: 46750000, spreadPercent: 0.61, growthPercent: 0.23 },
    { code: "UK", name: "United Kingdom", totalCases: 272826, casesDelta: 1604, activeCases: 233267, fatalities: 38376, fatalitiesDelta: 215, fatalityRate: 14.07, population: 67880000, spreadPercent: 0.40, growthPercent: 0.59 },
    { code: "Ita", name: "Italy", totalCases: 232664, casesDelta: 416, activeCases: 43691, fatalities: 33340, fatalitiesDelta: 111, fatalityRate: 14.33, population: 60460000, spreadPercent: 0.38, growthPercent: 0.18 },
    { code: "Fra", name: "France", totalCases: 188625, casesDelta: 1828, activeCases: 91529, fatalities: 28771, fatalitiesDelta: 57, fatalityRate: 15.25, population: 65270000, spreadPercent: 0.29, growthPercent: 0.98 },
    { code: "Ger", name: "Germany", totalCases: 183294, casesDelta: 275, activeCases: 9019, fatalities: 8540, fatalitiesDelta: 11, fatalityRate: 4.66, population: 83780000, spreadPercent: 0.22, growthPercent: 0.15 },
    { code: "Ind", name: "India", totalCases: 181827, casesDelta: 8336, activeCases: 89995, fatalities: 5185, fatalitiesDelta: 205, fatalityRate: 2.85, population: 1380000000, spreadPercent: 0.013, growthPercent: 4.81 },
    { code: "Tur", name: "Turkey", totalCases: 163103, casesDelta: 983, activeCases: 31061, fatalities: 4515, fatalitiesDelta: 26, fatalityRate: 2.77, population: 84340000, spreadPercent: 0.19, growthPercent: 0.61 },
    { code: "Per", name: "Peru", totalCases: 155671, casesDelta: 7386, activeCases: 81894, fatalities: 4371, fatalitiesDelta: 141, fatalityRate: 2.81, population: 32970000, spreadPercent: 0.47, growthPercent: 4.98 },
    { code: "Irn", name: "Iran", totalCases: 148950, casesDelta: 2282, activeCases: 25487, fatalities: 7734, fatalitiesDelta: 57, fatalityRate: 5.19, population: 83990000, spreadPercent: 0.18, growthPercent: 1.56 },
    { code: "Chi", name: "Chile", totalCases: 94858, casesDelta: 4220, activeCases: 52561, fatalities: 997, fatalitiesDelta: 53, fatalityRate: 1.05, population: 19120000, spreadPercent: 0.50, growthPercent: 4.66 },
    { code: "Can", name: "Canada", totalCases: 90190, casesDelta: 772, activeCases: 34682, fatalities: 7071, fatalitiesDelta: 107, fatalityRate: 7.84, population: 37740000, spreadPercent: 0.24, growthPercent: 0.86 },
    { code: "Mex", name: "Mexico", totalCases: 84627, casesDelta: 3227, activeCases: 15487, fatalities: 9415, fatalitiesDelta: 371, fatalityRate: 11.13, population: 128900000, spreadPercent: 0.07, growthPercent: 3.96 },
    { code: "KSA", name: "Saudi Arabia", totalCases: 83384, casesDelta: 1618, activeCases: 23980, fatalities: 480, fatalitiesDelta: 22, fatalityRate: 0.58, population: 34810000, spreadPercent: 0.24, growthPercent: 1.98 }
  ],
  recentGrowth: [
    { code: "Brz", name: "Brazil", growth: 30102, percent: 6.43 },
    { code: "USA", name: "United States", growth: 23290, percent: 1.30 },
    { code: "Rus", name: "Russia", growth: 8952, percent: 2.31 },
    { code: "Ind", name: "India", growth: 8336, percent: 4.81 },
    { code: "Per", name: "Peru", growth: 7386, percent: 4.98 },
    { code: "Chi", name: "Chile", growth: 4220, percent: 4.66 },
    { code: "Mex", name: "Mexico", growth: 3227, percent: 3.96 },
    { code: "Pak", name: "Pakistan", growth: 2429, percent: 3.76 }
  ],
  trendTimeline: [
    { date: "24 May", cases: 5480000, formatted: "5.5m" },
    { date: "25", cases: 5580000, formatted: "5.6m" },
    { date: "26", cases: 5670000, formatted: "5.7m" },
    { date: "27", cases: 5770000, formatted: "5.8m" },
    { date: "28", cases: 5880000, formatted: "5.9m" },
    { date: "29", cases: 6000000, formatted: "6.0m" },
    { date: "30", cases: 6150482, formatted: "6.15m" }
  ]
};

export function numberWithCommas(num: number): string {
  if (num === null || num === undefined) return "0";
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export async function fetchLiveData(): Promise<CovidDataset> {
  try {
    const res = await fetch("https://disease.sh/v3/covid-19/all");
    const globalData = await res.json();
    
    const countriesRes = await fetch("https://disease.sh/v3/covid-19/countries?sort=cases");
    const rawCountries = await countriesRes.json();
    
    const top16 = rawCountries.slice(0, 16).map((c: any) => ({
      code: c.countryInfo.iso3 || c.country.substring(0, 3).toUpperCase(),
      name: c.country,
      totalCases: c.cases,
      casesDelta: c.todayCases,
      activeCases: c.active,
      fatalities: c.deaths,
      fatalitiesDelta: c.todayDeaths,
      fatalityRate: c.cases ? Number(((c.deaths / c.cases) * 100).toFixed(2)) : 0,
      population: c.population,
      spreadPercent: c.population ? Number(((c.cases / c.population) * 100).toFixed(2)) : 0,
      growthPercent: c.cases ? Number(((c.todayCases / (c.cases - c.todayCases || 1)) * 100).toFixed(2)) : 0
    }));

    const topGrowth = [...rawCountries]
      .sort((a: any, b: any) => b.todayCases - a.todayCases)
      .slice(0, 8)
      .map((c: any) => ({
        code: c.countryInfo.iso3 || c.country.substring(0, 3).toUpperCase(),
        name: c.country,
        growth: c.todayCases,
        percent: c.cases ? Number(((c.todayCases / (c.cases - c.todayCases || 1)) * 100).toFixed(2)) : 0
      }));

    const now = new Date();
    const formattedDate = `${now.getDate().toString().padStart(2, '0')}.${(now.getMonth() + 1).toString().padStart(2, '0')}.${now.getFullYear().toString().slice(-2)} • ${now.getUTCHours().toString().padStart(2, '0')}:${now.getUTCMinutes().toString().padStart(2, '0')} GMT`;

    return {
      lastUpdated: formattedDate + " (Live API)",
      global: {
        cases: globalData.cases,
        casesDelta: globalData.todayCases,
        fatalities: globalData.deaths,
        fatalitiesDelta: globalData.todayDeaths,
        activeCases: globalData.active,
        recoveries: globalData.recovered
      },
      countries: top16,
      recentGrowth: topGrowth,
      trendTimeline: SNAPSHOT_DATA.trendTimeline
    };
  } catch (err) {
    console.warn("Live API fetch failed, using benchmark snapshot:", err);
    return SNAPSHOT_DATA;
  }
}
