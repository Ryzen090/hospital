import { CommonModule } from '@angular/common';
import { Component, inject, Inject, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import {
    MAT_DIALOG_DATA,
    MatDialogModule,
    MatDialogRef,
} from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { SafeResourceUrl } from '@angular/platform-browser';
import { SafePipe } from '../../pipes/safe.pipe';
import { StaticFilePipe } from '../../pipes/static-file.pipe';

@Component({
    selector: 'app-image-display',
    imports: [
    CommonModule,
    MatProgressSpinnerModule,
    MatIconModule,
    MatButtonModule,
    MatDialogModule,
    StaticFilePipe,
],
    providers: [
        SafePipe,
        StaticFilePipe
    ],
    templateUrl: './image-display.component.html',
    styleUrls: ['./image-display.component.scss'],
})
export class ImageDisplayComponent implements OnInit {
    isLoading!: boolean;
    previewUrl: SafeResourceUrl | null = null;

    constructor(
        @Inject(MAT_DIALOG_DATA) public data: any,
    ) {
        this.data = data?.componentData?.data || null;

        if(this.data?.previewUrl) {
            this.previewUrl = this.data?.previewUrl || null;
        }

    }

    ngOnInit(): void {
        this.isLoading = true;
    }

    hideLoader() {
        this.isLoading = false;
    }
}
