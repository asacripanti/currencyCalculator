// utils/dateRangeFromLabel.js

function formatDate(date) {
  return date.toISOString().split('T')[0]; // "YYYY-MM-DD"
}

function dateRangeFromLabel(rangeLabel) {
  const end = new Date();
  const start = new Date();

  switch (rangeLabel) {
    case "1D":
      start.setDate(start.getDate() - 1);
      break;
    case "1W":
      start.setDate(start.getDate() - 7);
      break;
    case "1M":
      start.setMonth(start.getMonth() - 1);
      break;
    case "3M":
      start.setMonth(start.getMonth() - 3);
      break;
    case "1Y":
      start.setFullYear(start.getFullYear() - 1);
      break;
    case "5Y":
      start.setFullYear(start.getFullYear() - 5);
      break;
    default:
      throw new Error(`Unknown range label: ${rangeLabel}`);
  }

  return {
    start: formatDate(start),
    end: formatDate(end),
  };
}

export default dateRangeFromLabel;