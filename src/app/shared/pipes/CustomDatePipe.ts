import { Pipe, PipeTransform } from '@angular/core';
import { DatePipe } from '@angular/common';

@Pipe({
  name: 'ordinalDate',
  standalone: true,
})
export class OrdinalDatePipe implements PipeTransform {
  constructor(private datePipe: DatePipe) {}

  transform(value: Date | string | number): string | null {
    if (!value) return null;

    const date = new Date(value);
    const day = date.getDate();
    const suffix = this.getSuffix(day);

    const monthYear = this.datePipe.transform(date, 'MMMM, y'); // "August, 2025"
    return `${day}${suffix} ${monthYear}`;
  }

  private getSuffix(day: number): string {
    if (day > 3 && day < 21) return 'th'; // 11th–20th
    switch (day % 10) {
      case 1:
        return 'st';
      case 2:
        return 'nd';
      case 3:
        return 'rd';
      default:
        return 'th';
    }
  }
}
