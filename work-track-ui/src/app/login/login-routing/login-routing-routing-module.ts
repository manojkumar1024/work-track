import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginPage } from '../login-page/login-page';
import { RegisgterPage } from '../regisgter-page/regisgter-page';

const routes: Routes = [
  {path: '', component: LoginPage },
  {path: 'register', component: RegisgterPage },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LoginRoutingRoutingModule {}
