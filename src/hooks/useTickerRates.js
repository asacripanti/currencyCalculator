// useTickerRates.js
import { useQuery } from '@tanstack/react-query';

const TICKER_PAIRS = [
  { base: 'USD', quote: 'JPY' },
  { base: 'GBP', quote: 'USD' },
  { base: 'USD', quote: 'CHF' },
  { base: 'EUR', quote: 'GBP' },
  { base: 'AUD', quote: 'USD' },
  { base: 'USD', quote: 'CAD' },
];

function getYesterday() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().split('T')[0];
}

async function fetchRatesForBase(base, quotes, date = 'latest') {
  const res = await fetch(
    `https://api.frankfurter.dev/v1/${date}?from=${base}&to=${quotes.join(',')}`
  );
  if (!res.ok) throw new Error(`Failed to fetch rates for ${base}`);
  const data = await res.json();
  return data.rates;
}

export function useTickerRates() {
  return useQuery({
    queryKey: ['tickerRates'],
    queryFn: async () => {
      // Group pairs by base currency so we can batch requests
      const byBase = TICKER_PAIRS.reduce((acc, { base, quote }) => {
        acc[base] = acc[base] ? [...acc[base], quote] : [quote];
        return acc;
      }, {});

      const yesterday = getYesterday();

      const results = await Promise.all(
        Object.entries(byBase).map(async ([base, quotes]) => {
          const [current, previous] = await Promise.all([
            fetchRatesForBase(base, quotes),
            fetchRatesForBase(base, quotes, yesterday),
          ]);
          return { base, quotes, current, previous };
        })
      );

      return results.flatMap(({ base, quotes, current, previous }) =>
        quotes.map((quote) => {
          const rate = current[quote];
          const prevRate = previous[quote];
          const change = rate - prevRate;
          const percentChange = (change / prevRate) * 100;
          return {
            pair: `${base}/${quote}`,
            base,
            quote,
            rate,
            change,
            percentChange,
          };
        })
      );
    },
    staleTime: 1000 * 60 * 5,
    refetchInterval: 1000 * 60 * 5,
  });
}