import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Login {
  register(user: any): boolean {

    const existingUser = JSON.parse(
      localStorage.getItem('registeredUser') || 'null'
    );

    if (existingUser?.email === user.email) {
      return false;
    }

    localStorage.setItem('registeredUser', JSON.stringify(user));

    return true;
  }

  login(email: string, password: string): 'ok' | 'not_registered' | 'wrong_password' {
    const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const normalizedEmail = email.trim().toLowerCase();

    const userByEmail = users.find(
      (u: any) => u.email.toLowerCase() === normalizedEmail
    );

    if (!userByEmail) return 'not_registered';
    if (userByEmail.password !== password) return 'wrong_password';

    localStorage.setItem('currentUser', JSON.stringify(userByEmail));
    return 'ok';
  }
}
