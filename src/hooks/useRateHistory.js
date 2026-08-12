import { useQuery } from '@tanstack/react-query';
import dateRangeFromLabel from '../utils/dateRangeFromLabel';

function useRateHistory(base, target, rangeLabel) {
  const { start, end } = dateRangeFromLabel(rangeLabel);

  return useQuery({
    queryKey: ["rateHistory", base, target, rangeLabel],
    queryFn: () =>
      fetch(`https://api.frankfurter.dev/v1/${start}..${end}?base=${base}&symbols=${target}`)
        .then((res) => res.json()),
    enabled: !!base && !!target && base !== target,
  });
}

export default useRateHistory;