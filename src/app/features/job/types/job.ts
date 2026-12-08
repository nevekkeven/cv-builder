import { MonthRange } from '../../../common/types/month-range';

export interface Job {
  id: string;
  positionName: string;
  jobPeriod: MonthRange;
  companyId: string;
  tasks: string[];
  technologies: string[];
}
