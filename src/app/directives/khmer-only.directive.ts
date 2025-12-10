import { Directive, HostListener, Input } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[kmInput]'
})
export class KhmerOnlyDirective {
  @Input() allowSpace: boolean = false; // Optionally allow spaces

  private khmerRegex = /^[\u1780-\u17FF\u19E0-\u19FF]+$/;

  constructor(private ngControl: NgControl) {}

  @HostListener('keypress', ['$event'])
  onKeyPress(event: KeyboardEvent): void {
    const char = event.key;
    if (!this.isKhmerCharacter(char)) {
      event.preventDefault(); // Prevent input of non-Khmer characters
    }
  }

  @HostListener('paste', ['$event'])
  onPaste(event: ClipboardEvent): void {
    event.preventDefault();
    const clipboardData = event.clipboardData?.getData('text') || '';
    const filteredValue = this.filterKhmer(clipboardData);

    if (this.ngControl.control) {
      const currentValue = this.ngControl.control.value || '';
      this.ngControl.control.setValue(currentValue + filteredValue);
    }
  }

  private isKhmerCharacter(char: string): boolean {
    const regex = this.allowSpace ? /^[\u1780-\u17FF\u19E0-\u19FF\s]$/ : /^[\u1780-\u17FF\u19E0-\u19FF]$/;
    return regex.test(char);
  }

  private filterKhmer(value: string): string {
    const regex = this.allowSpace ? /[\u1780-\u17FF\u19E0-\u19FF\s]/g : /[\u1780-\u17FF\u19E0-\u19FF]/g;
    return value.match(regex)?.join('') || '';
  }
}
