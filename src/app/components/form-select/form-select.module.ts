import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatSelectModule } from '@angular/material/select';
import { FormSelectComponent } from './form-select.component';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { TranslateModule } from '@ngx-translate/core';
import { ContainerSmoothScrollDirective } from '../../directives/container-smooth-scroll.directive';
import { EmptyListComponent } from "../empty-list/empty-list.component";



@NgModule({
  declarations: [FormSelectComponent],
  imports: [
    CommonModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    FormsModule,
    MatIconModule,
    MatDividerModule,
    ReactiveFormsModule,
    TranslateModule,
    ContainerSmoothScrollDirective,
    EmptyListComponent
],
  exports: [
    MatSelectModule,
    FormSelectComponent,
  ]
})
export class FormSelectModule { }
