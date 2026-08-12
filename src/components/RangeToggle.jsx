import React from "react";

function RangeToggle({ ranges, activeRange, onRangeChange }) {
  return (
    <div className="rangeToggleShell" role="tablist" aria-label="Chart range">
      {ranges.map((range) => (
        <button
          key={range}
          role="tab"
          aria-selected={activeRange === range}
          className={`rangeButton ${activeRange === range ? 'active' : ''}`}
          onClick={() => onRangeChange(range)}
        >
          {range}
        </button>
      ))}
    </div>
  );
}

export default RangeToggle;