import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MessageService } from 'primeng/api';
import { PasswordModule } from 'primeng/password';
import { ToastModule } from 'primeng/toast';
import { Login } from '../services/login';


@Component({
  selector: 'app-login-page',
  imports: [ReactiveFormsModule, ToastModule, PasswordModule, RouterLink],
  templateUrl: './login-page.html',
  styleUrl: './login-page.scss',
  providers: [MessageService],
})
export class LoginPage {
  loginForm!: FormGroup;
  errorMessage = '';
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private messageService: MessageService,
    private loginService: Login,
  ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [
        Validators.required,
        this.noWhitespace,
        Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/),
      ]],
      // Strength rules belong on the register page, not here.
      password: ['', [Validators.required, this.noWhitespace]],
    });

    // Strip any pasted/injected spaces without re-triggering valueChanges loops.
    for (const field of ['email', 'password'] as const) {
      const ctrl = this.loginForm.get(field)!;
      ctrl.valueChanges.subscribe((val: string) => {
        if (typeof val === 'string' && /\s/.test(val)) {
          ctrl.setValue(val.replace(/\s+/g, ''), { emitEvent: false });
        }
      });
    }

    // Clear the old login error once the user edits either field.
    this.loginForm.valueChanges.subscribe(() => (this.errorMessage = ''));
  }

  blockSpace(event: KeyboardEvent): void {
    if (event.key === ' ' || event.code === 'Space') {
      event.preventDefault();
    }
  }

  showError(name: string): boolean {
    const control = this.loginForm.get(name)!;
    return control.invalid && (control.touched || control.dirty);
  }

  get emailNotRegistered(): boolean {
    const control = this.loginForm.get('email')!;
    if (control.invalid) return false; // wait for a complete email address

    const email = String(control.value ?? '').toLowerCase();
    const users: { email: string }[] = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    return !users.some((u) => u.email.trim().toLowerCase() === email);
  }

  login(): void {
    if (this.isSubmitting) return;
    this.errorMessage = '';

    if (this.emailNotRegistered) return;

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { email, password } = this.loginForm.getRawValue();
    const status = this.loginService.login(String(email).toLowerCase(), password);

    if (status !== 'ok') {
      this.errorMessage = 'Incorrect password!';
      return;
    }

    this.isSubmitting = true;
    this.messageService.add({
      severity: 'success',
      summary: 'Success',
      detail: 'Login successful!',
    });

    setTimeout(async () => {
      const moved = await this.router.navigate(['/dashboard']).catch(() => false);
      if (!moved) {
        this.isSubmitting = false;
        this.errorMessage = 'Could not open the dashboard.';
      }
    }, 800);
  }

  private noWhitespace = (control: AbstractControl): ValidationErrors | null => {
    const value = String(control.value ?? '');
    return /\s/.test(value) ? { whitespace: true } : null;
  };
}