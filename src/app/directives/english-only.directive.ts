import { Directive, HostListener, Input } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[enInput]'
})
export class EnglishOnlyDirective {

  @Input() allowSpace: boolean = false; // Optionally allow spaces

  private englishRegex = /^[a-zA-Z]+$/;

  constructor(private ngControl: NgControl) {}

  @HostListener('keypress', ['$event'])
  onKeyPress(event: KeyboardEvent): void {
    const char = event.key;
    if (!this.isEnglishCharacter(char)) {
      event.preventDefault(); // Prevent input of non-English characters
    }
  }

  @HostListener('paste', ['$event'])
  onPaste(event: ClipboardEvent): void {
    event.preventDefault();
    const clipboardData = event.clipboardData?.getData('text') || '';
    const filteredValue = this.filterEnglish(clipboardData.trim());

    if (this.ngControl.control) {
      const currentValue = this.ngControl.control.value || '';
      this.ngControl.control.setValue(currentValue + filteredValue);
    }
  }

  private isEnglishCharacter(char: string): boolean {
    const regex = this.allowSpace ? /^[a-zA-Z\s]$/ : /^[a-zA-Z]$/;
    return regex.test(char);
  }

  private filterEnglish(value: string): string {
    const regex = this.allowSpace ? /[a-zA-Z\s]/g : /[a-zA-Z]/g;
    return value.match(regex)?.join('') || '';
  }

}
