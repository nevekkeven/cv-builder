import { Component, input, model } from '@angular/core';
import { form, FormField, FormValueControl, readonly, required } from '@angular/forms/signals';
import { TranslocoPipe } from '@jsverse/transloco';
import { TextInput } from '../../../../common/components/input/input';
import { Job } from '../../../job/types';
import { Cv } from '../../types';

@Component({
  imports: [FormField, TextInput, TranslocoPipe],
  selector: 'app-cv-edit',
  templateUrl: './cv-edit.html',
})
export class CvEdit implements FormValueControl<Cv> {
  jobs = input.required<Job[]>();

  value = model<Cv>({
    id: '',
    name: '',
    jobIds: [],
  });

  cvForm = form(this.value, (path) => {
    readonly(path.id);
    required(path.name);
  });

  isJobSelected(jobId: string): boolean {
    return this.value().jobIds.includes(jobId);
  }

  toggleJob(jobId: string, event: Event): void {
    const selected = (event.currentTarget as HTMLInputElement).checked;
    this.value.update((cv) => ({
      ...cv,
      jobIds: selected
        ? [...new Set([...cv.jobIds, jobId])]
        : cv.jobIds.filter((id) => id !== jobId),
    }));
  }
}
