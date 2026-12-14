import { Component, input } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { CertificateAndPermitDisplay } from '../../../certificates-and-permits/components/certificate-and-permit-display/certificate-and-permit-display';
import { DistinctionDisplay } from '../../../distinction/components/distinction-display/distinction-display';
import { EducationDisplay } from '../../../education/components/education-display/education-display';
import { JobDisplay } from '../../../job/components/job-display/job-display';
import { ContactDisplay } from '../../../contact/components/contact-display/contact-display';
import { SummaryDisplay } from '../../../summary/components/summary-display/summary-display';
import { LinkDisplay } from '../../../link/components/link-display/link-display';
import type { Company } from '../../../company/types';
import type { Job } from '../../../job/types';
import type { CvDisplayModel } from '../../types/cv-display-model';
import { CompactContactDisplay } from './components/compact-contact-display/compact-contact-display';
import { CompactWorkExperienceDisplay } from './components/compact-work-experience-display/compact-work-experience-display';
import { CompactEducationDisplay } from './components/compact-education-display/compact-education-display';
import { CompactAwardDisplay } from './components/compact-award-display/compact-award-display';
import { CompactCertificateAndPermitDisplay } from './components/compact-certificate-and-permit-display/compact-certificate-and-permit-display';

@Component({
  imports: [
    CompactContactDisplay,
    CompactWorkExperienceDisplay,
    CompactAwardDisplay,
    CompactCertificateAndPermitDisplay,
    SummaryDisplay,
    LinkDisplay,
    CompactEducationDisplay,
    TranslocoPipe,
  ],
  selector: 'app-compact-cv',
  styleUrl: './compact-cv.scss',
  templateUrl: './compact-cv.html',
})
export class CompactCv {
  cv = input.required<CvDisplayModel>();

  companyFor(job: Job): Company | null {
    return this.cv().companies.find((company) => company.id === job.companyId) ?? null;
  }
}
