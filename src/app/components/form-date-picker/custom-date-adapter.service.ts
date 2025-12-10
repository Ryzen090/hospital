import { Injectable } from '@angular/core';
import { NativeDateAdapter } from '@angular/material/core';

@Injectable({
  providedIn: 'root'
})
export class CustomDateAdapter extends NativeDateAdapter {
  private khmerMonths = [
    'មករា',
    'កុម្ភៈ',
    'មិនា',
    'មេសា',
    'ឧសភា',
    'មិថុនា',
    'កក្កដា',
    'សីហា',
    'កញ្ញា',
    'តុលា',
    'វិច្ឆិកា',
    'ធ្នូ',
  ];

  private khmerNumbers = ['០', '១', '២', '៣', '៤', '៥', '៦', '៧', '៨', '៩'];

  override format(date: Date, displayFormat: any): string {
    if (!date) return '';

    const day = this.toKhmerNumber(date.getDate());
    const month = this.khmerMonths[date.getMonth()];
    const year = this.toKhmerNumber(date.getFullYear());

    return `${day}-${month}-${year}`;
  }

  override parse(value: any): Date | null {
    if (typeof value === 'string') {
      const parts = value.split('-');
      if (parts.length === 3) {
        const day = this.toEnglishNumber(parts[0]);
        const month = this.khmerMonths.indexOf(parts[1]);
        const year = this.toEnglishNumber(parts[2]);

        if (month !== -1) {
          return new Date(year, month, day);
        }
      }
    }
    return null;
  }

  private toKhmerNumber(value: number | string): string {
    return String(value)
      .split('')
      .map((digit) => (this.khmerNumbers[+digit] || digit))
      .join('');
  }

  private toEnglishNumber(value: string): number {
    const khmerToEnglishMap: { [key: string]: string } = {
      '០': '0',
      '១': '1',
      '២': '2',
      '៣': '3',
      '៤': '4',
      '៥': '5',
      '៦': '6',
      '៧': '7',
      '៨': '8',
      '៩': '9',
    };
    return parseInt(
      value
        .split('')
        .map((char: string) => khmerToEnglishMap[char] || char)
        .join(''),
      10
    );
  }
}
