import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AngularSvgIconModule } from 'angular-svg-icon';

import { AuthRoutingModule } from './auth-routing-module';
import { Roles } from './Components/roles/roles';
import { Login } from './Components/login/login';
import { Shabe } from './Components/shabe/shabe';
import { CreateAccountPatient } from './Components/create-account-patient/create-account-patient';

@NgModule({
  declarations: [Roles, Login, Shabe, CreateAccountPatient],
  imports: [CommonModule, AuthRoutingModule, AngularSvgIconModule],
})
export class AuthModule {}
