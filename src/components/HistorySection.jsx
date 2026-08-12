import React from "react";
import TabBar from "./TabBar";
import { useState } from "react";
import OpenLastShell from "./OpenLastShell";
import FavoritesPanel from './FavoritesPanel';
import useRateHistory from "../hooks/useRateHistory";
import RateHistoryChart from "./RateHistoryChart";
import ComparePanel from "./ComparePanel";
import ConversionLogPanel from "./ConversionLogPanel";

function HistorySection({ 
   sendCurrency, 
   receiveCurrency, 
   sendAmount, 
   favorites, 
   onToggleFavorite,
   log, 
   onDeleteLogEntry,
   onClearLog,
  }) {
  const [activeTab, setActiveTab] = useState("history");
  const [activeRange, setActiveRange] = useState("1D");

  const tabs = [
    { id: "history", label: "HISTORY" },
    { id: "compare", label: "COMPARE" },
    { id: "favorites", label: "FAVORITES" },
    { id: "log", label: "LOG" }
  ];

  const ranges = ["1D", "1W", "1M", "3M", "1Y", "5Y"];

  const { data: historyData, isLoading: isHistoryLoading, isError: isHistoryError } =
    useRateHistory(sendCurrency, receiveCurrency, activeRange);

  // Frankfurter's time-series response shape: { rates: { "2026-06-10": { EUR: 0.85 }, ... } }
  // Convert to a sorted array of { date, rate } for both the stats and the chart
  const sortedSeries = historyData?.rates
    ? Object.entries(historyData.rates)
        .map(([date, rateObj]) => ({ date, rate: rateObj[receiveCurrency] }))
        .sort((a, b) => a.date.localeCompare(b.date))
    : [];

  const openRate = sortedSeries[0]?.rate;
  const lastRate = sortedSeries[sortedSeries.length - 1]?.rate;
  const change = openRate != null && lastRate != null ? lastRate - openRate : null;
  const changePercent = openRate ? (change / openRate) * 100 : null;
  const isPositive = change != null && change >= 0;

  const stats = {
    open: openRate?.toFixed(4) ?? "—",
    last: lastRate?.toFixed(4) ?? "—",
    change: change != null ? `${isPositive ? '+' : ''}${change.toFixed(4)}` : "—",
    changePercent: changePercent != null ? `${isPositive ? '+' : ''}${changePercent.toFixed(2)}%` : "—",
    isPositive,
  };

  return (
   <section className="historySection">
      <div className="historyTabsShell">
        <TabBar tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
      </div>

      {activeTab === "history" && (
        <>
          <OpenLastShell
            stats={stats}
            ranges={ranges}
            activeRange={activeRange}
            onRangeChange={setActiveRange}
          />
          <div className="historyGraphShell">
            {isHistoryLoading && <p>Loading chart…</p>}
            {isHistoryError && <p>Something went wrong loading the chart.</p>}
            {!isHistoryLoading && !isHistoryError && (
              <RateHistoryChart
                series={sortedSeries}
                pairLabel={`${sendCurrency}/${receiveCurrency}`}
              />
            )}
          </div>
        </>
      )}

      {activeTab === "compare" && (
        <ComparePanel sendCurrency={sendCurrency} sendAmount={sendAmount} favorites={favorites} onToggleFavorite={onToggleFavorite}/>
      )}

      {activeTab === "favorites" && (
        <FavoritesPanel favorites={favorites} onToggleFavorite={onToggleFavorite} />
      )}

      {activeTab === "log" && (
        <ConversionLogPanel 
          log={log}
          onDeleteLogEntry={onDeleteLogEntry}
          onClearLog={onClearLog}
        />
      )}
    </section>
  );
}

export default HistorySection;
