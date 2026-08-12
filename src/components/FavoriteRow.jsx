import { useQuery } from '@tanstack/react-query';
import StarIcon from './StarIcon';
function getYesterdayDateString() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().split('T')[0]; // "YYYY-MM-DD"
}

function FavoriteRow({ pair, onToggleFavorite }) {
  const { base, target } = pair;
  const yesterday = getYesterdayDateString();

  const { data: todayData, isLoading: isTodayLoading } = useQuery({
    queryKey: ["rate", base, target, "today"],
    queryFn: () =>
      fetch(`https://api.frankfurter.dev/v1/latest?base=${base}&symbols=${target}`)
        .then((res) => res.json()),
  });

  const { data: yesterdayData, isLoading: isYesterdayLoading } = useQuery({
    queryKey: ["rate", base, target, yesterday],
    queryFn: () =>
      fetch(`https://api.frankfurter.dev/v1/${yesterday}?base=${base}&symbols=${target}`)
        .then((res) => res.json()),
  });

  const isLoading = isTodayLoading || isYesterdayLoading;
  const todayRate = todayData?.rates?.[target];
  const yesterdayRate = yesterdayData?.rates?.[target];

  const percentChange =
    todayRate && yesterdayRate
      ? ((todayRate - yesterdayRate) / yesterdayRate) * 100
      : null;

  const isPositive = percentChange != null && percentChange >= 0;

  return (
    <div className="favoriteRow">
      <div className="favoritePairLabel">
        {base} <span className="arrow">→</span> {target}
      </div>

      {isLoading ? (
        <div className="favoriteRateLoading">…</div>
      ) : (
        <div className="favoriteRateShell">
          <div className="favoriteRateValue">{todayRate?.toFixed(4)}</div>
          {percentChange != null && (
            <div className={`favoriteRateChange ${isPositive ? 'positive' : 'negative'}`}>
              {isPositive ? '▲' : '▼'} {isPositive ? '+' : ''}{percentChange.toFixed(2)}%
            </div>
          )}
        </div>
      )}

      <button
        className="unpinButton"
        onClick={() => onToggleFavorite(pair)}
        aria-label={`Unpin ${base} to ${target}`}
      >
        <StarIcon filled />
      </button>
    </div>
  );
}

export default FavoriteRow;