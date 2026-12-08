import { MonthRange } from '../../../common/types/month-range';

export interface Education {
  id: string;
  name: string;
  place: string;
  educationPeriod: MonthRange;
}
