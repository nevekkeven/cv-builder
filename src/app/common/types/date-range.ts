export interface DateRange {
  start: Date;
  end: Date;
}

export function monthDate(year: number, month: string | number): Date {
  const monthNumber = Number(month);
  if (!Number.isInteger(year) || year < 1 || year > 9999
    || !Number.isInteger(monthNumber) || monthNumber < 1 || monthNumber > 12) {
    return new Date(Number.NaN);
  }

  const date = new Date(0);
  date.setFullYear(year, monthNumber - 1, 1);
  date.setHours(0, 0, 0, 0);
  return date;
}

export function isValidDateRange(range: DateRange): boolean {
  const { start, end } = range;
  return start instanceof Date && end instanceof Date
    && Number.isFinite(start.getTime()) && Number.isFinite(end.getTime())
    && start.getTime() <= end.getTime();
}

export function restoreDateRange(value: unknown): DateRange {
  const range = value as { start?: unknown; end?: unknown } | null;
  const restore = (item: unknown): Date => {
    if (item instanceof Date) return item;
    if (typeof item === 'string' || typeof item === 'number') return new Date(item);
    if (item && typeof item === 'object' && 'year' in item && 'month' in item) {
      const legacy = item as { year: number | null; month: string };
      return legacy.year ? monthDate(legacy.year, legacy.month) : new Date(Number.NaN);
    }
    return new Date(Number.NaN);
  };
  return { start: restore(range?.start), end: restore(range?.end) };
}
