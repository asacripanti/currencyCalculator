import React from 'react';
import StatCard from './StatCard';
import RangeToggle from './RangeToggle';

function OpenLastShell({ stats, ranges, activeRange, onRangeChange }) {
  return (
    <div className="openLastShell">
      <div className="statCardsGroup">
        <StatCard label="OPEN" value={stats.open} />
        <StatCard label="LAST" value={stats.last} />
        <StatCard label="CHANGE" value={stats.change} tone={stats.isPositive ? 'positive' : 'negative'} />
        <StatCard label="% CHANGE" value={stats.changePercent} tone={stats.isPositive ? 'positive' : 'negative'} />
      </div>
      <RangeToggle ranges={ranges} activeRange={activeRange} onRangeChange={onRangeChange} />
    </div>
  );
}

export default OpenLastShell;