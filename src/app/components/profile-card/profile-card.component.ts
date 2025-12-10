import { Component, Input, OnInit} from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-profile-card',
  templateUrl: './profile-card.component.html',
  styleUrl: './profile-card.component.scss',
  imports: [TranslateModule],
})
export class ProfileCardComponent implements OnInit {
    @Input() name?: string;
    @Input() specialty?: string;
    @Input() imageUrl?: string;
  constructor() { }

  ngOnInit(): void {
  }

}
