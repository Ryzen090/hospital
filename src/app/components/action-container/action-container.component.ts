import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-action-container',
  imports: [],
  templateUrl: './action-container.component.html',
  styleUrl: './action-container.component.scss'
})
export class ActionContainerComponent {
    @Input() align: 'start' | 'end' = 'end';
}
