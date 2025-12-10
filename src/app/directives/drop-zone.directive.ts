import {
  Directive,
  EventEmitter,
  HostBinding,
  HostListener,
  Input,
  Output,
} from '@angular/core';

@Directive({
    selector: '[appDropZone]',
})
export class DropZoneDirective {
    @Output() fileDropped = new EventEmitter<any>();

    isMultiple: boolean = false;
    @Input()
    set multiple(value: any) {
        this.isMultiple = value === '' || value === 'true' || value === true;
    }

    @HostBinding('class')
    elementClass = 'drop-zone';

    @HostBinding('class.fileover') fileOver!: boolean;
    // Dragover listener
    @HostListener('dragover', ['$event']) onDragOver(evt: Event) {
        evt.preventDefault();
        evt.stopPropagation();
        this.fileOver = true;
    }

    // Dragleave listener
    @HostListener('dragleave', ['$event']) public onDragLeave(evt: Event) {
        evt.preventDefault();
        evt.stopPropagation();
        this.fileOver = false;
    }

    // Drop listener
    @HostListener('drop', ['$event']) public ondrop(evt: Event) {
        evt.preventDefault();
        evt.stopPropagation();
        this.fileOver = false;
        let files = (evt as DragEvent)?.dataTransfer?.files as FileList;
        this.fileDropped.emit(files);
    }
}
