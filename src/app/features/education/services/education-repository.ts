import { restoreDateRange } from '../../../common/types/date-range';
import { Service } from '@angular/core';
import { Education } from '../types';

@Service()
export class EducationRepository {
  private readonly storageKey = 'educations';

  getAll(): Education[] {
    const data = localStorage.getItem(this.storageKey);

    return data
      ? (JSON.parse(data) as Education[]).map((education) => ({
          ...education,
          institutionName: education.institutionName ?? '',
          educationPeriod: restoreDateRange(education.educationPeriod),
        }))
      : [];
  }

  create(education: Omit<Education, 'id'>): Education {
    const educations = this.getAll();
    const created: Education = {
      ...education,
      id: crypto.randomUUID(),
    };

    educations.push(created);
    this.save(educations);
    return created;
  }

  update(id: string, education: Education): void {
    const educations = this.getAll();
    const index = educations.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new Error(`Education with id "${id}" not found.`);
    }

    educations[index] = education;
    this.save(educations);
  }

  delete(id: string): void {
    this.save(this.getAll().filter((item) => item.id !== id));
  }

  private save(educations: Education[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(educations));
  }
}
