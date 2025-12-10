import { AfterViewInit, Component, ComponentRef, ContentChild, ElementRef, Inject, ViewChild, ViewContainerRef } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { IconButtonComponent } from '../icon-button/icon-button.component';
import { MatIconModule } from '@angular/material/icon';
import { CoreDialogData } from './types/core-dialog-data';
import { TranslateModule } from '@ngx-translate/core';

@Component({
    selector: 'app-core-dialog',
    templateUrl: './core-dialog.component.html',
    styleUrl: './core-dialog.component.scss',
    imports: [
        MatDialogModule,
        IconButtonComponent,
        MatIconModule,
        TranslateModule
    ],
})
export class CoreDialogComponent<T> implements AfterViewInit {
    @ViewChild('container', { read: ViewContainerRef }) container!: ViewContainerRef;

    hasChildActions = false; // Flag to check for child actions
    constructor(
        private dialogRef: MatDialogRef<CoreDialogComponent<T>>,
        @Inject(MAT_DIALOG_DATA) public data: CoreDialogData<T>
    ) {}

    ngAfterViewInit() {
        // console.log('core dialog init', this.hasChildActions);

        this.container.clear();
        const componentRef: ComponentRef<any> = this.container.createComponent(this.data.component);


        // Pass data if the child component has an `dialogData` input
        if ('dialogData' in componentRef.instance) {
            (componentRef.instance as { dialogData: T | undefined }).dialogData = this.data.componentData;
        }


        // Pass dialogRef  if the child component has an `dialogRef` input
        if ('dialogRef' in componentRef.instance) {
            (componentRef.instance as { dialogRef: MatDialogRef<any> }).dialogRef = this.dialogRef;
        }


        // Check if the child has mat-dialog-actions
        setTimeout(() => {
            const nativeElement = (componentRef.hostView as any).rootNodes[0] as HTMLElement;
            this.hasChildActions = !!nativeElement.querySelector('mat-dialog-actions');
        });
    }
}
