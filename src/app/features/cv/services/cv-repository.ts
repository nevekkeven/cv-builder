import { Service } from '@angular/core';
import { Cv } from '../types';

@Service()
export class CvRepository {
  private readonly storageKey = 'cvs';

  getAll(): Cv[] {
    const data = localStorage.getItem(this.storageKey);

    if (!data) {
      return [];
    }

    type StoredCv = Partial<Cv> & Pick<Cv, 'id' | 'name'> & { summaryIds?: string[] };

    return (JSON.parse(data) as StoredCv[]).map(({ summaryId, summaryIds, ...cv }) => ({
      ...cv,
      summaryId: summaryId ?? summaryIds?.[0] ?? '',
      linkIds: cv.linkIds ?? [],
      jobIds: cv.jobIds ?? [],
      educationIds: cv.educationIds ?? [],
      certificateAndPermitIds: cv.certificateAndPermitIds ?? [],
      distinctionIds: cv.distinctionIds ?? [],
    }));
  }

  create(cv: Omit<Cv, 'id'>): Cv {
    const cvs = this.getAll();
    const newCv: Cv = {
      ...cv,
      id: crypto.randomUUID(),
    };

    cvs.push(newCv);
    this.save(cvs);
    return newCv;
  }

  update(id: string, cv: Cv): void {
    const cvs = this.getAll();
    const index = cvs.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new Error(`CV with id "${id}" not found.`);
    }

    cvs[index] = cv;
    this.save(cvs);
  }

  private save(cvs: Cv[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(cvs));
  }
}
