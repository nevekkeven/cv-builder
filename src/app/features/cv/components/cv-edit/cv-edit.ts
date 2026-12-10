import { Component, inject, input, model } from '@angular/core';
import { form, FormField, FormValueControl, readonly, required } from '@angular/forms/signals';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { TextInput } from '../../../../common/components/input/input';
import { Summary } from '../../../summary/types';
import { Link } from '../../../link/types';
import type { TranslatableLanguage } from '../../../../common/types';
import { CertificateAndPermit } from '../../../certificates-and-permits/types';
import { Distinction } from '../../../distinction/types';
import { Education } from '../../../education/types';
import { Job } from '../../../job/types';
import { Cv } from '../../types';

@Component({
  imports: [FormField, TextInput, TranslocoPipe],
  selector: 'app-cv-edit',
  templateUrl: './cv-edit.html',
})
export class CvEdit implements FormValueControl<Cv> {
  private readonly transloco = inject(TranslocoService);

  summaries = input.required<Summary[]>();
  links = input.required<Link[]>();
  jobs = input.required<Job[]>();
  educations = input.required<Education[]>();
  certificatesAndPermits = input.required<CertificateAndPermit[]>();
  distinctions = input.required<Distinction[]>();

  value = model<Cv>({
    id: '',
    name: '',
    summaryIds: [],
    linkIds: [],
    jobIds: [],
    educationIds: [],
    certificateAndPermitIds: [],
    distinctionIds: [],
  });

  cvForm = form(this.value, (path) => {
    readonly(path.id);
    required(path.name);
  });

  isSummarySelected(summaryId: string): boolean {
    return this.value().summaryIds.includes(summaryId);
  }

  toggleSummary(summaryId: string, event: Event): void {
    const selected = (event.currentTarget as HTMLInputElement).checked;
    this.value.update((cv) => ({
      ...cv,
      summaryIds: selected
        ? [...new Set([...cv.summaryIds, summaryId])]
        : cv.summaryIds.filter((id) => id !== summaryId),
    }));
  }

  summaryPreview(summary: Summary): string {
    const text = summary.text.replace(/\s+/g, ' ').trim();
    return text.length > 100 ? `${text.slice(0, 100)}...` : text;
  }

  isLinkSelected(linkId: string): boolean {
    return this.value().linkIds.includes(linkId);
  }

  toggleLink(linkId: string, event: Event): void {
    const selected = (event.currentTarget as HTMLInputElement).checked;
    this.value.update((cv) => ({
      ...cv,
      linkIds: selected
        ? [...new Set([...cv.linkIds, linkId])]
        : cv.linkIds.filter((id) => id !== linkId),
    }));
  }

  linkPreview(link: Link): string {
    return link.link.length > 100 ? `${link.link.slice(0, 100)}...` : link.link;
  }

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

  isEducationSelected(educationId: string): boolean {
    return this.value().educationIds.includes(educationId);
  }

  toggleEducation(educationId: string, event: Event): void {
    const selected = (event.currentTarget as HTMLInputElement).checked;
    this.value.update((cv) => ({
      ...cv,
      educationIds: selected
        ? [...new Set([...cv.educationIds, educationId])]
        : cv.educationIds.filter((id) => id !== educationId),
    }));
  }

  isCertificateAndPermitSelected(id: string): boolean {
    return this.value().certificateAndPermitIds.includes(id);
  }

  toggleCertificateAndPermit(id: string, event: Event): void {
    const selected = (event.currentTarget as HTMLInputElement).checked;
    this.value.update((cv) => ({
      ...cv,
      certificateAndPermitIds: selected
        ? [...new Set([...cv.certificateAndPermitIds, id])]
        : cv.certificateAndPermitIds.filter((itemId) => itemId !== id),
    }));
  }

  isDistinctionSelected(distinctionId: string): boolean {
    return this.value().distinctionIds.includes(distinctionId);
  }

  toggleDistinction(distinctionId: string, event: Event): void {
    const selected = (event.currentTarget as HTMLInputElement).checked;
    this.value.update((cv) => ({
      ...cv,
      distinctionIds: selected
        ? [...new Set([...cv.distinctionIds, distinctionId])]
        : cv.distinctionIds.filter((id) => id !== distinctionId),
    }));
  }

  distinctionName(distinction: Distinction): string {
    const language = this.transloco.getActiveLang();
    const name = distinction.name;
    const activeName =
      language === 'en' || language === 'fr'
        ? name[language as TranslatableLanguage]
        : undefined;

    return activeName ?? name.en ?? name.fr ?? '';
  }
}
