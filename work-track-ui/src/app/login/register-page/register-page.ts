import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MessageService } from 'primeng/api';
import { SelectModule } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { PasswordModule } from 'primeng/password';

interface RegisteredUser {
  fullName: string;
  email: string;
  password: string;
  organizationName: string;
  countryCode: string;
  phoneNumber: string;
}

@Component({
  selector: 'app-register-page',
  imports: [ReactiveFormsModule, SelectModule, ToastModule, PasswordModule, RouterLink],
  templateUrl: './register-page.html',
  styleUrl: './register-page.scss',
  providers: [MessageService]
})
export class RegisterPage {
  registerForm!: FormGroup;
  isSubmitting = false;

  countries = [{ name: 'India', code: 'IN', dialCode: '+91' }];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private messageService: MessageService
  ) { }

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      fullName: ['', [
        Validators.required,
        // Single spaces only between words; no leading/trailing or consecutive spaces
        Validators.pattern(/^\p{L}[\p{L}\p{M}]*(?:[ .'-]\p{L}[\p{L}\p{M}]*)*\.?$/u)
      ]],
      email: ['', [
        Validators.required,
        this.noWhitespace,
        Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/),
        this.emailTaken
      ]],
      password: ['', [
        Validators.required,
        this.noWhitespace,
        Validators.pattern(/^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).{8,12}$/)
      ]],
      organizationName: ['', [
        Validators.required,
        // Single spaces only between words/tokens; no leading/trailing or consecutive spaces
        Validators.pattern(/^[A-Za-z0-9](?:[ &.,'()_-]?[A-Za-z0-9]+)*$/)
      ]],
      countryCode: ['+91', Validators.required],
      phoneNumber: ['', [
        Validators.required,
        this.noWhitespace,
        Validators.pattern(/^[6-9]\d{9}$/)
      ]]
    });
  }

  blockSpace(event: KeyboardEvent): void {
    if (event.key === ' ' || event.code === 'Space') {
      event.preventDefault();
    }
  }

  private noWhitespace = (control: AbstractControl): ValidationErrors | null => {
    const value = String(control.value ?? '');
    return /\s/.test(value) ? { whitespace: true } : null;
  };

  showError(name: string): boolean {
    const control = this.registerForm.get(name)!;
    return control.invalid && (control.touched || control.dirty);
  }

  register(): void {
    if (this.isSubmitting) return;

    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      this.messageService.add({
        severity: 'warn',
        summary: 'Warning',
        detail: 'Please fix the highlighted fields.'
      });
      return;
    }

    const raw = this.registerForm.getRawValue();
    const user: RegisteredUser = {
      ...raw,
      fullName: raw.fullName.trim(),
      email: raw.email.trim().toLowerCase(),
      organizationName: raw.organizationName.trim()
    };

    const users = this.getUsers();
    const phoneExists = users.some(
      (u) => u.countryCode === user.countryCode && u.phoneNumber === user.phoneNumber
    );

    if (phoneExists) {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Phone number is already registered!'
      });
      return;
    }

    this.isSubmitting = true;
    // Demo only: never store real passwords in localStorage.
    localStorage.setItem('registeredUsers', JSON.stringify([...users, user]));

    this.messageService.add({
      severity: 'success',
      summary: 'Success',
      detail: 'Registration successful!'
    });

    setTimeout(() => this.router.navigate(['/login']), 1000);
  }

  private getUsers(): RegisteredUser[] {
    return JSON.parse(localStorage.getItem('registeredUsers') || '[]');
  }

  private emailTaken = (control: AbstractControl): ValidationErrors | null => {
    const email = String(control.value ?? '').trim().toLowerCase();
    return this.getUsers().some((u) => u.email === email) ? { emailTaken: true } : null;
  };
}