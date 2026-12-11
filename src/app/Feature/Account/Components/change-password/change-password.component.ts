import { Component, inject } from '@angular/core';
import { ProfileDataService } from '../../Services/profile-data.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ChangePasswordRequest } from '../../interface/change-password';
import { PasswordModule } from 'primeng/password';
import { FormsModule } from '@angular/forms';
import { CustomButtonComponent } from '../../../../shared/components/custom-button/custom-button.component';
import { AppInputComponent } from '../../../../shared/components/Form/app-input/app-input.component';

@Component({
  selector: 'app-change-password',
  imports: [
    PasswordModule,
    FormsModule,
    ReactiveFormsModule,
    CustomButtonComponent,
    AppInputComponent,
  ],
  templateUrl: './change-password.component.html',
  styleUrl: './change-password.component.scss',
})
export class ChangePasswordComponent {
  private readonly _profileDataService = inject(ProfileDataService);
  private readonly _fb = inject(FormBuilder);
  value!: string;
  changePasswordForm = this._fb.nonNullable.group({
    currentPassword: ['', Validators.required],
    newPassword: [
      '',
      Validators.required,
      Validators.minLength(8),
      Validators.pattern(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      ),
    ],
    confirmPassword: ['', Validators.required],
  });

  changePassword() {
    if (this.changePasswordForm.invalid) {
      this.changePasswordForm.markAllAsTouched();
      return;
    }
    const request: ChangePasswordRequest =
      this.changePasswordForm.getRawValue();
    this._profileDataService.changePassword(request).subscribe({
      next: (res) => {
        console.log(res);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
