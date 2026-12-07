import { Component } from '@angular/core';
import { TextInput } from '../../../../common/components/input/input';
import { TranslocoPipe} from '@jsverse/transloco';

@Component({
  imports: [TranslocoPipe, TextInput],
  selector: 'app-job-edit-page',
  styleUrl: './job-edit-page.scss',
  templateUrl: './job-edit-page.html',
})
export class JobEditPage {}
