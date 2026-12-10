import { Component, input } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { Company } from '../../../company/types';
import { CertificateAndPermitDisplay } from '../../../certificates-and-permits/components/certificate-and-permit-display/certificate-and-permit-display';
import { CertificateAndPermit } from '../../../certificates-and-permits/types';
import { DistinctionDisplay } from '../../../distinction/components/distinction-display/distinction-display';
import { Distinction } from '../../../distinction/types';
import { EducationDisplay } from '../../../education/components/education-display/education-display';
import { Education } from '../../../education/types';
import { JobDisplay } from '../../../job/components/job-display/job-display';
import { Job } from '../../../job/types';
import { ContactDisplay } from '../../../contact/components/contact-display/contact-display';
import { Contact } from '../../../contact/types';
import { SummaryDisplay } from '../../../summary/components/summary-display/summary-display';
import { Summary } from '../../../summary/types';
import { LinkDisplay } from '../../../link/components/link-display/link-display';
import { Link } from '../../../link/types';
import { Cv } from '../../types';
import { NgxPrintDirective } from 'ngx-print';

@Component({
  imports: [
    ContactDisplay,
    SummaryDisplay,
    LinkDisplay,
    JobDisplay,
    EducationDisplay,
    CertificateAndPermitDisplay,
    DistinctionDisplay,
    TranslocoPipe,
    NgxPrintDirective
  ],
  selector: 'app-cv-display',
  styleUrl: './cv-display.scss',
  templateUrl: './cv-display.html',
})
export class CvDisplay {
  cv = input.required<Cv>();
  contact = input<Contact | null>(null);
  summaries = input<Summary[]>([]);
  links = input<Link[]>([]);
  jobs = input.required<Job[]>();
  companies = input.required<Company[]>();
  educations = input.required<Education[]>();
  certificatesAndPermits = input.required<CertificateAndPermit[]>();
  distinctions = input.required<Distinction[]>();

  companyFor(job: Job): Company | null {
    return this.companies().find((company) => company.id === job.companyId) ?? null;
  }

  downloadPdf(): void {
    window.print();
  }
}
