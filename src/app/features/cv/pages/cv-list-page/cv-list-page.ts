import { Component, inject, signal } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { ContactRepository } from '../../../contact/services/contact-repository';
import { Contact } from '../../../contact/types';
import { SummaryRepository } from '../../../summary/services/summary-repository';
import { Summary } from '../../../summary/types';
import { LinkRepository } from '../../../link/services/link-repository';
import { Link } from '../../../link/types';
import { CompanyRepository } from '../../../company/services/company-repository';
import { Company } from '../../../company/types';
import { CertificateAndPermitRepository } from '../../../certificates-and-permits/services/certificate-and-permit-repository';
import { CertificateAndPermit } from '../../../certificates-and-permits/types';
import { DistinctionRepository } from '../../../distinction/services/distinction-repository';
import { Distinction } from '../../../distinction/types';
import { EducationRepository } from '../../../education/services/education-repository';
import { Education } from '../../../education/types';
import { JobRepository } from '../../../job/services/job-repository';
import { Job } from '../../../job/types';
import { CvDisplay } from '../../components/cv-display/cv-display';
import { CvEdit } from '../../components/cv-edit/cv-edit';
import { CvRepository } from '../../services/cv-repository';
import { Cv } from '../../types';
import type { CvDisplayModel } from '../../types/cv-display-model';

@Component({
  imports: [CvDisplay, CvEdit, TranslocoPipe],
  selector: 'app-cv-list-page',
  templateUrl: './cv-list-page.html',
})
export class CvListPage {
  private readonly cvRepository = inject(CvRepository);
  private readonly contactRepository = inject(ContactRepository);
  private readonly summaryRepository = inject(SummaryRepository);
  private readonly linkRepository = inject(LinkRepository);
  private readonly jobRepository = inject(JobRepository);
  private readonly companyRepository = inject(CompanyRepository);
  private readonly educationRepository = inject(EducationRepository);
  private readonly certificateAndPermitRepository = inject(CertificateAndPermitRepository);
  private readonly distinctionRepository = inject(DistinctionRepository);

  cvs = signal(this.cvRepository.getAll());
  contact = signal<Contact | null>(this.contactRepository.get());
  summaries = signal(this.summaryRepository.getAll());
  links = signal(this.linkRepository.getAll());
  jobs = signal(this.jobRepository.getAll());
  companies = signal(this.companyRepository.getAll());
  educations = signal(this.educationRepository.getAll());
  certificatesAndPermits = signal(this.certificateAndPermitRepository.getAll());
  distinctions = signal(this.distinctionRepository.getAll());
  editingCv = signal<Cv | null>(null);
  creatingCv = signal(false);

  startCreating(): void {
    this.creatingCv.set(true);
    this.editingCv.set({
      id: '',
      name: '',
      summaryIds: [],
      linkIds: [],
      jobIds: [],
      educationIds: [],
      certificateAndPermitIds: [],
      distinctionIds: [],
    });
  }

  startEditing(cv: Cv): void {
    this.creatingCv.set(false);
    this.editingCv.set({
      ...cv,
      summaryIds: [...(cv.summaryIds ?? [])],
      linkIds: [...(cv.linkIds ?? [])],
      jobIds: [...cv.jobIds],
      educationIds: [...cv.educationIds],
      certificateAndPermitIds: [...cv.certificateAndPermitIds],
      distinctionIds: [...cv.distinctionIds],
    });
  }

  saveCv(cv: Cv): void {
    if (!cv.name.trim()) {
      throw new Error('A CV must have a name.');
    }

    const availableJobIds = new Set(this.jobs().map((job) => job.id));
    const availableSummaryIds = new Set(this.summaries().map((summary) => summary.id));
    const availableLinkIds = new Set(this.links().map((link) => link.id));
    const availableEducationIds = new Set(this.educations().map((education) => education.id));
    const availableCertificateAndPermitIds = new Set(
      this.certificatesAndPermits().map((item) => item.id),
    );
    const availableDistinctionIds = new Set(this.distinctions().map((distinction) => distinction.id));
    const savedCv = {
      ...cv,
      name: cv.name.trim(),
      summaryIds: (cv.summaryIds ?? []).filter((id) => availableSummaryIds.has(id)),
      linkIds: (cv.linkIds ?? []).filter((id) => availableLinkIds.has(id)),
      jobIds: cv.jobIds.filter((jobId) => availableJobIds.has(jobId)),
      educationIds: cv.educationIds.filter((id) => availableEducationIds.has(id)),
      certificateAndPermitIds: cv.certificateAndPermitIds.filter((id) =>
        availableCertificateAndPermitIds.has(id),
      ),
      distinctionIds: cv.distinctionIds.filter((id) => availableDistinctionIds.has(id)),
    };

    if (this.creatingCv()) {
      this.cvRepository.create({
        name: savedCv.name,
        summaryIds: savedCv.summaryIds,
        linkIds: savedCv.linkIds,
        jobIds: savedCv.jobIds,
        educationIds: savedCv.educationIds,
        certificateAndPermitIds: savedCv.certificateAndPermitIds,
        distinctionIds: savedCv.distinctionIds,
      });
    } else {
      this.cvRepository.update(savedCv.id, savedCv);
    }

    this.cvs.set(this.cvRepository.getAll());
    this.editingCv.set(null);
    this.creatingCv.set(false);
  }

  cancelEditing(): void {
    this.editingCv.set(null);
    this.creatingCv.set(false);
  }

  jobsFor(cv: Cv): Job[] {
    const jobsById = new Map(this.jobs().map((job) => [job.id, job]));
    return cv.jobIds
      .map((jobId) => jobsById.get(jobId))
      .filter((job): job is Job => job !== undefined);
  }

  summariesFor(cv: Cv): Summary[] {
    const summariesById = new Map(this.summaries().map((summary) => [summary.id, summary]));
    return (cv.summaryIds ?? [])
      .map((id) => summariesById.get(id))
      .filter((summary): summary is Summary => summary !== undefined);
  }

  linksFor(cv: Cv): Link[] {
    const linksById = new Map(this.links().map((link) => [link.id, link]));
    return (cv.linkIds ?? [])
      .map((id) => linksById.get(id))
      .filter((link): link is Link => link !== undefined);
  }

  educationsFor(cv: Cv): Education[] {
    const educationsById = new Map(this.educations().map((education) => [education.id, education]));
    return cv.educationIds
      .map((id) => educationsById.get(id))
      .filter((education): education is Education => education !== undefined);
  }

  certificatesAndPermitsFor(cv: Cv): CertificateAndPermit[] {
    const itemsById = new Map(this.certificatesAndPermits().map((item) => [item.id, item]));
    return cv.certificateAndPermitIds
      .map((id) => itemsById.get(id))
      .filter((item): item is CertificateAndPermit => item !== undefined);
  }

  distinctionsFor(cv: Cv): Distinction[] {
    const distinctionsById = new Map(
      this.distinctions().map((distinction) => [distinction.id, distinction]),
    );
    return cv.distinctionIds
      .map((id) => distinctionsById.get(id))
      .filter((distinction): distinction is Distinction => distinction !== undefined);
  }

  cvDisplayModel(cv: Cv): CvDisplayModel {
    return {
      ...cv,
      contact: this.contact(),
      summaries: this.summariesFor(cv),
      links: this.linksFor(cv),
      jobs: this.jobsFor(cv),
      companies: this.companies(),
      educations: this.educationsFor(cv),
      certificatesAndPermits: this.certificatesAndPermitsFor(cv),
      distinctions: this.distinctionsFor(cv),
    };
  }

  canSave(cv: Cv): boolean {
    return cv.name.trim().length > 0;
  }
}
