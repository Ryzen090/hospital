import {
    FormGroup,
    Validators,
    FormControl,
    ReactiveFormsModule,
} from '@angular/forms';
import { Login } from '../../types/login';
import { TranslateModule } from '@ngx-translate/core';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, Router } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { AuthService } from '../../services/auth.service';
import { Component, DestroyRef, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ButtonComponent } from '../../components/button/button.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FormInputPasswordComponent } from '../../components/form-input/components/form-input-password/form-input-password.component';

@Component({
    selector: 'app-login',
    imports: [
        MatIconModule,
        MatInputModule,
        ButtonComponent,
        TranslateModule,
        MatFormFieldModule,
        ReactiveFormsModule,
        MatProgressSpinnerModule,
        FormInputPasswordComponent,
    ],
    templateUrl: './login.component.html',
    styleUrl: './login.component.scss',
})
export class LoginComponent {
    errorMessage = signal('');
    isLoading: boolean = false;

    constructor(
        private authService: AuthService,
        private route: ActivatedRoute,
        private router: Router,
        private destroyRef: DestroyRef
    ) {}

    form = new FormGroup({
        username: new FormControl('', Validators.required),
        password: new FormControl('', Validators.required),
    });

    onLogin() {
        if (this.form.invalid) return this.form.markAllAsTouched();
        this.isLoading = true;
        this.authService
            .login(this.form.value as Login)
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe({
                next: (res) => {
                    this.isLoading = false;
                    if (this.route.snapshot.queryParams['returnUrl']) {
                        this.router.navigateByUrl(
                            this.route.snapshot.queryParams['returnUrl']
                        );
                    } else this.router.navigate(['']);
                },
                error: () => (this.isLoading = false),
            });
    }
}
