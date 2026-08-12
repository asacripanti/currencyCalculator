// RateHistoryChart.jsx
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

function formatTickDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function RateHistoryChart({ series, pairLabel }) {
  if (series.length === 0) {
    return <p className="chartEmptyState">No data available for this range.</p>;
  }

  const rates = series.map((point) => point.rate);
  const minRate = Math.min(...rates);
  const maxRate = Math.max(...rates);

  return (
    <div className="rateHistoryChart">
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={series} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="rateGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a3e635" stopOpacity={0.5} />
              <stop offset="100%" stopColor="#a3e635" stopOpacity={0} />
            </linearGradient>
          </defs>

          <XAxis
            dataKey="date"
            tickFormatter={formatTickDate}
            stroke="#525252"
            tick={{ fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            minTickGap={40}
          />

          <YAxis
            domain={[minRate, maxRate]}
            stroke="#525252"
            tick={{ fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(val) => val.toFixed(4)}
          />

          <Tooltip
            formatter={(value) => [`${value.toFixed(4)}`, pairLabel]}
            labelFormatter={formatTickDate}
            contentStyle={{ background: '#171717', border: '1px solid #262626' }}
          />

          <Area
            type="monotone"
            dataKey="rate"
            stroke="#a3e635"
            strokeWidth={2}
            fill="url(#rateGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default RateHistoryChart;