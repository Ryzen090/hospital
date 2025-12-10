import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { User } from '../../../../types/user';
import { LanguageEnum } from '../../../../types/enums/language.enum';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-administrator',
  imports: [],
  templateUrl: './administrator.component.html',
  styleUrl: './administrator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AdministratorComponent {
  user = signal<User | null>(null);
  LanguageEnum = LanguageEnum;
  constructor(
    private route: ActivatedRoute, 
    private userService: UserService
  ) {
  }
}
