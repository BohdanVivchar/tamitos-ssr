import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'ta-qa-section',
  imports: [TranslateModule],
  templateUrl: './qa-section.component.html',
  styleUrl: './qa-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class QASectionComponent {
  translate = inject(TranslateService);
  QUESTIONS = [
    {
      question: this.translate.instant('BOOK.QA_1_QUESTION'),
      answer: this.translate.instant('BOOK.QA_1_ANSWER'),
    },
    {
      question: this.translate.instant('BOOK.QA_2_QUESTION'),
      answer: this.translate.instant('BOOK.QA_2_ANSWER'),
    },
    {
      question: this.translate.instant('BOOK.QA_3_QUESTION'),
      answer: this.translate.instant('BOOK.QA_3_ANSWER'),
    },
    {
      question: this.translate.instant('BOOK.QA_4_QUESTION'),
      answer: this.translate.instant('BOOK.QA_4_ANSWER'),
    },
  ];
}
