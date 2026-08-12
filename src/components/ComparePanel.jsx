import { useQuery } from '@tanstack/react-query';
import POPULAR_CURRENCIES from '../constants/popularCurrencies';
import CompareRow from './CompareRow';

function ComparePanel({ sendCurrency, sendAmount, favorites, onToggleFavorite }) {
  const symbols = POPULAR_CURRENCIES.filter((code) => code !== sendCurrency).join(",");

  const { data, isLoading, isError } = useQuery({
    queryKey: ["compare", sendCurrency, symbols],
    queryFn: () =>
      fetch(`https://api.frankfurter.dev/v1/latest?base=${sendCurrency}&symbols=${symbols}`)
        .then((res) => res.json()),
    enabled: !!sendCurrency && !!symbols,
  });

  if (!sendAmount) {
    return (
      <div className="comparePanel">
        <p className="compareEmptyState">Enter an amount to compare currencies.</p>
      </div>
    );
  }

  if (isLoading) return <p>Loading comparison…</p>;
  if (isError) return <p>Something went wrong loading the comparison.</p>;

  const rates = data?.rates ?? {};
  console.log(rates); // check: does this object have a BDT key at all?
  const rows = Object.entries(rates); // [ [code, rate], [code, rate], ... ]

  return (
    <div className="comparePanel">
      <div className="compareHeader">
        <div className="compareSpanShell">
            <span className="multiCurrencySpan">MULTI-CURRENCY</span>
            <span className="fromSpan"><strong>{sendAmount}</strong> FROM {sendCurrency}</span>
        </div>
        <span className="pairsSpan">{rows.length} PAIRS</span>
      </div>
      <div className="compareList">
        {rows.map(([code, rate]) => (
          <CompareRow
            key={code}
            base={sendCurrency}
            target={code}
            rate={rate}
            sendAmount={sendAmount}
            isFavorited={favorites.some((fav) => fav.base === sendCurrency && fav.target === code)}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>
    </div>
  );
}

export default ComparePanel;