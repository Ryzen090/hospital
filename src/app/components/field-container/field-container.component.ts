import { Component, input, signal } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { FieldErrorComponent } from '../field-error/field-error.component';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-field-container',
  imports: [MatInputModule, FieldErrorComponent],
  templateUrl: './field-container.component.html',
  styleUrl: './field-container.component.scss',
  host: { 'class': 'field-container' }
})
export class FieldContainerComponent {
  control = input.required<FormControl>();
  label = input<string>();
  hint = input<string>();
  errorPatternMsg = input<string>();
  isRequired = signal(false);
  private statusChangesSubscription?: Subscription;

  ngOnInit() {
    this.statusChangesSubscription = this.control().statusChanges.subscribe(() => {
      this.isRequired.set(this.control().hasValidator(Validators.required));
    });
  }

  ngOnDestroy() {
    if (this.statusChangesSubscription) {
      this.statusChangesSubscription.unsubscribe();
    }
  }
}
