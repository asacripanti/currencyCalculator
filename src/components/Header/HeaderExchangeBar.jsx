import React from "react";
import { useTickerRates } from "../../hooks/useTickerRates";
import LiveMarketsChip from "./LiveMarketsChip";
import ExchangeChip from "./ExchangeChip";

// const marketChips = [
//   { pair: "USD/JPY", rate: "157.91", change: "+0.04%", trend: "positive" },
//   { pair: "GBP/USD", rate: "1.3575", change: "-0.22%", trend: "negative" },
//   { pair: "USD/CHF", rate: "0.9098", change: "+0.13%", trend: "positive" },
//   { pair: "EUR/GBP", rate: "0.8633", change: "+0.11%", trend: "positive" },
//   { pair: "AUD/USD", rate: "0.7208", change: "+0.08%", trend: "positive" },
//   { pair: "USD/CAD", rate: "1.3815", change: "+0.04%", trend: "positive" },
// ];

// function HeaderExchangeBar() {
//     return(
//         <div className="headerExchangeBar">
//             <LiveMarketsChip />
//             <div className="exchangeChipsRow">
//               {marketChips.map((item) => (
//                 <ExchangeChip
//                   key={item.pair}
//                   pair={item.pair}
//                   rate={item.rate}
//                   change={item.change}
//                   trend={item.trend}
//                 />
//               ))}
//             </div>
//         </div>
//     )
// }

function formatRate(rate, quote) {
  const decimals = quote === "JPY" ? 2 : 4;
  return rate.toFixed(decimals);
}

function formatChange(percentChange) {
  const sign = percentChange >= 0 ? "+" : "";
  return `${sign}${percentChange.toFixed(2)}%`;
}

function HeaderExchangeBar() {
  const { data: pairs, isLoading, isError } = useTickerRates();

  return (
    <div className="headerExchangeBar">
      <LiveMarketsChip />
      <div className="exchangeChipsRow">
        {isLoading && <span className="tickerStatus">Loading rates…</span>}
        {isError && <span className="tickerStatus">Rates unavailable</span>}
        {pairs?.map(({ pair, rate, quote, percentChange }) => (
          <ExchangeChip
            key={pair}
            pair={pair}
            rate={formatRate(rate, quote)}
            change={formatChange(percentChange)}
            trend={percentChange >= 0 ? "positive" : "negative"}
          />
        ))}
      </div>
    </div>
  );
}

export default HeaderExchangeBar;