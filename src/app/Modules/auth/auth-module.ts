import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AuthRoutingModule } from './auth-routing-module';
import { Roles } from './Components/roles/roles';
import { Login } from './Components/login/login';
import { Shabe } from './Components/shabe/shabe';

@NgModule({
  declarations: [Roles, Login, Shabe],
  imports: [CommonModule, AuthRoutingModule],
})
export class AuthModule {}
