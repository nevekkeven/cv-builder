import type { Company } from '../../company/types';
import type { CertificateAndPermit } from '../../certificates-and-permits/types';
import type { Contact } from '../../contact/types';
import type { Distinction } from '../../distinction/types';
import type { Education } from '../../education/types';
import type { Job } from '../../job/types';
import type { Link } from '../../link/types';
import type { Cv } from './cv';

export interface CvDisplayModel extends Cv {
  contact: Contact | null;
  summary: string;
  links: Link[];
  jobs: Job[];
  companies: Company[];
  educations: Education[];
  certificatesAndPermits: CertificateAndPermit[];
  distinctions: Distinction[];
}
