import { inject, Pipe, PipeTransform, Signal } from '@angular/core';
import {
    SafeHtml,
    SafeResourceUrl,
    SafeScript,
    SafeStyle,
    SafeUrl,
} from '@angular/platform-browser';
import { environment } from '../../environments/environment';
import { LocalStorageService } from '../services/local-storage.service';
import { LocalStorageEnum } from '../types/enums/local-storage.enum';
import { SafePipe } from './safe.pipe';

@Pipe({
    name: 'staticFile',
})
export class StaticFilePipe implements PipeTransform {
    private downloadPath = '/shared/file-data/download/';
    private readonly service = inject(LocalStorageService);
    private readonly safeUrl = inject(SafePipe);
    transform(
        value: string,
        size?: 's' | 'm' | 'l' | null,
        hasToken: boolean = false
    ): SafeResourceUrl | null {
        if (value) {
            let mainPath: string = `${environment.api_url}${this.downloadPath}${value}`;
            let imgSize: string = size ? `image_size=${size}` : '';

            if (hasToken) {
                return this.safeUrl.transform(
                    `${mainPath}?token=${this.service.get(
                        LocalStorageEnum.Token
                    )}&${imgSize}`,
                    'resourceUrl'
                );
            } else {
                return this.safeUrl.transform(`${mainPath}?${imgSize}`, 'resourceUrl');
            }
        }
        return null;
    }
}
