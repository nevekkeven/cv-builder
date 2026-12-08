export interface MonthDate {
  year: number | null;
  month: string;
}

export interface MonthRange {
  start: MonthDate;
  end: MonthDate;
}

export function isValidMonthRange(range: MonthRange): boolean {
  const { start, end } = range;
  const startMonth = Number(start.month);
  const endMonth = Number(end.month);

  if (
    !start.year ||
    !end.year ||
    !Number.isInteger(start.year) ||
    !Number.isInteger(end.year) ||
    start.year > 9999 ||
    end.year > 9999 ||
    startMonth < 1 ||
    startMonth > 12 ||
    endMonth < 1 ||
    endMonth > 12
  ) {
    return false;
  }

  return start.year * 12 + startMonth <= end.year * 12 + endMonth;
}
