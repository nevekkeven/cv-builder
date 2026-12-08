import { Component, inject, signal } from '@angular/core';
import { CompanyRepository } from '../../../company/services/company-repository';
import { JobList } from '../../components/job-list/job-list';
import { JobRepository } from '../../services/job-repository';
import { Job } from '../../types';
import { isValidMonthRange } from '../../../../common/types/month-range';

@Component({
  imports: [JobList],
  selector: 'app-job-list-page',
  templateUrl: './job-list-page.html',
})
export class JobListPage {
  private readonly jobRepository = inject(JobRepository);
  private readonly companyRepository = inject(CompanyRepository);

  jobs = signal(this.jobRepository.getAll());
  companies = signal(this.companyRepository.getAll());
  editingJob = signal<Job | null>(null);
  creatingJob = signal(false);

  startEditing(job: Job): void {
    this.creatingJob.set(false);
    this.editingJob.set({
      ...job,
    });
  }

  startCreating(): void {
    this.creatingJob.set(true);
    this.editingJob.set({
      id: '',
      positionName: '',
      jobPeriod: {
        start: { year: null, month: '' },
        end: { year: null, month: '' },
      },
      companyId: '',
      tasks: [],
      technologies: [],
    });
  }

  saveJob(job: Job): void {
    if (!isValidMonthRange(job.jobPeriod)) {
      throw new Error('A job must have a valid month range.');
    }

    if (!job.companyId || !this.companies().some((company) => company.id === job.companyId)) {
      throw new Error('A job must be associated with an existing company.');
    }

    if (this.creatingJob()) {
      this.jobRepository.create({
        positionName: job.positionName,
        jobPeriod: job.jobPeriod,
        companyId: job.companyId,
        tasks: job.tasks,
        technologies: job.technologies,
      });
    } else {
      this.jobRepository.update(job.id, job);
    }

    this.jobs.set(this.jobRepository.getAll());
    this.editingJob.set(null);
    this.creatingJob.set(false);
  }

  cancelEditing(): void {
    this.editingJob.set(null);
    this.creatingJob.set(false);
  }
}
