import { CommonModule } from '@angular/common';
import { Component, input, Input, ViewEncapsulation } from '@angular/core';
import { MatChipsModule } from '@angular/material/chips';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-chip',
  templateUrl: './chip.component.html',
  styleUrl: './chip.component.scss',
  encapsulation: ViewEncapsulation.None,
  imports: [
    CommonModule,
    TranslateModule,
    MatChipsModule
  ],
})
export class ChipComponent {
  background = input<boolean>(false);
  value = input<any>();
  sub_Value = input<any>();
  prefixWord = input<string>();
  class = input<string>('');
  arrayElement = input<any>();
  isArrayElement(value: any) {
    return Array.isArray(value);
  }
}
