import { DateRange } from '../../../common/types/date-range';

export interface Job {
  id: string;
  positionName: string;
  jobPeriod: DateRange;
  companyId: string;
  tasks: string[];
  technologies: string[];
}
