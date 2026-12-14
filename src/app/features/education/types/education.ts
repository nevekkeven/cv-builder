import { DateRange } from '../../../common/types/date-range';

export interface Education {
  id: string;
  name: string;
  place: string;
  educationPeriod: DateRange;
}
