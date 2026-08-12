import StarIcon from './StarIcon';
import currencyToCountry from '../utils/currencyToCountry';

function CompareRow({ base, target, rate, sendAmount, isFavorited, onToggleFavorite }) {
  const { flag, name } = currencyToCountry[target] ?? {};

  const convertedAmount = (parseFloat(sendAmount) * rate).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <div className="compareRow">
      <div className="compareRowInfo">
        {flag && <img src={flag} alt="" className="compareFlag" />}
        <div className='compareCodeNameShell'>
          <div className="compareCode">{target}</div>
          <div className="compareName muted">{name ?? target}</div>
        </div>
      </div>

      <div className="compareRowValues">
        <div className="compareAmount">{convertedAmount}</div>
        <div className="compareRate muted">@ {rate.toFixed(4)}</div>
      </div>

      <button
        className={`compareFavoriteButton ${isFavorited ? "isFavorited" : ""}`}
        onClick={() => onToggleFavorite({ base, target })}
        aria-pressed={isFavorited}
        aria-label={`${isFavorited ? "Unpin" : "Pin"} ${base} to ${target}`}
      >
        <StarIcon filled={isFavorited} />
      </button>
    </div>
  );
}

export default CompareRow;