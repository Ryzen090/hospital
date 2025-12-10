import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
    selector: '[appNonNegative]',
})
export class NonNegativeDirective {
    private previousValue: string = '0';

    constructor(private el: ElementRef) {
        this.previousValue = this.el.nativeElement.value || '0';
    }

    private validateAndUpdate(value: string, event?: Event): boolean {
        const numValue = parseFloat(value);

        if ((isNaN(numValue) || numValue < 0) && value !== '') {
            this.el.nativeElement.value = this.previousValue;
            event?.stopPropagation();
            return false;
        }

        this.previousValue = value;
        return true;
    }

    @HostListener('input', ['$event']) onInputChange(event: Event) {
        this.validateAndUpdate(this.el.nativeElement.value, event);
    }

    @HostListener('paste', ['$event']) onPaste(event: ClipboardEvent) {
        event.preventDefault();
        const pastedText = event.clipboardData?.getData('text/plain') || '';

        if (this.validateAndUpdate(pastedText)) {
            this.insertAtCursor(pastedText);
        } else {
            this.insertAtCursor(this.previousValue);
        }
    }

    @HostListener('blur') onBlur() {
        this.validateAndUpdate(this.el.nativeElement.value);
    }

    private insertAtCursor(text: string) {
        const element = this.el.nativeElement;
        const startPos = element.selectionStart;
        const endPos = element.selectionEnd;

        element.value =
            element.value.substring(0, startPos) +
            text +
            element.value.substring(endPos);
        element.setSelectionRange(
            startPos + text.length,
            startPos + text.length
        );

        element.dispatchEvent(new Event('input', { bubbles: true }));
    }
}
