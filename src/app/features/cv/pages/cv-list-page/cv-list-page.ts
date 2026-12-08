import { Component, inject, signal } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { CompanyRepository } from '../../../company/services/company-repository';
import { Company } from '../../../company/types';
import { JobRepository } from '../../../job/services/job-repository';
import { Job } from '../../../job/types';
import { CvDisplay } from '../../components/cv-display/cv-display';
import { CvEdit } from '../../components/cv-edit/cv-edit';
import { CvRepository } from '../../services/cv-repository';
import { Cv } from '../../types';

@Component({
  imports: [CvDisplay, CvEdit, TranslocoPipe],
  selector: 'app-cv-list-page',
  templateUrl: './cv-list-page.html',
})
export class CvListPage {
  private readonly cvRepository = inject(CvRepository);
  private readonly jobRepository = inject(JobRepository);
  private readonly companyRepository = inject(CompanyRepository);

  cvs = signal(this.cvRepository.getAll());
  jobs = signal(this.jobRepository.getAll());
  companies = signal(this.companyRepository.getAll());
  editingCv = signal<Cv | null>(null);
  creatingCv = signal(false);

  startCreating(): void {
    this.creatingCv.set(true);
    this.editingCv.set({
      id: '',
      name: '',
      jobIds: [],
    });
  }

  startEditing(cv: Cv): void {
    this.creatingCv.set(false);
    this.editingCv.set({ ...cv, jobIds: [...cv.jobIds] });
  }

  saveCv(cv: Cv): void {
    if (!cv.name.trim()) {
      throw new Error('A CV must have a name.');
    }

    const availableJobIds = new Set(this.jobs().map((job) => job.id));
    const savedCv = {
      ...cv,
      name: cv.name.trim(),
      jobIds: cv.jobIds.filter((jobId) => availableJobIds.has(jobId)),
    };

    if (this.creatingCv()) {
      this.cvRepository.create({
        name: savedCv.name,
        jobIds: savedCv.jobIds,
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

  canSave(cv: Cv): boolean {
    return cv.name.trim().length > 0;
  }
}
