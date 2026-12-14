import { restoreDateRange } from '../../../common/types/date-range';
import { Service } from '@angular/core';
import { Job } from '../types';

@Service()
export class JobRepository {
  private readonly storageKey = 'jobs';

  getAll(): Job[] {
    const data = localStorage.getItem(this.storageKey);

    return data
      ? (JSON.parse(data) as Job[]).map((job) => ({
          ...job,
          jobPeriod: restoreDateRange(job.jobPeriod),
          tasks: job.tasks ?? [],
          technologies: job.technologies ?? [],
        }))
      : [];
  }

  create(job: Omit<Job, 'id'>): Job {
    const jobs = this.getAll();
    const newJob: Job = {
      ...job,
      id: crypto.randomUUID(),
    };

    jobs.push(newJob);
    this.save(jobs);
    return newJob;
  }

  update(id: string, job: Job): void {
    const jobs = this.getAll();
    const index = jobs.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new Error(`Job with id "${id}" not found.`);
    }

    jobs[index] = job;
    this.save(jobs);
  }

  private save(jobs: Job[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(jobs));
  }
}
