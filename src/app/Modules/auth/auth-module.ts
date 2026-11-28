import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AuthRoutingModule } from './auth-routing-module';
import { Roles } from './Components/roles/roles';
import { Login } from './Components/login/login';

@NgModule({
  declarations: [Roles , Login],
  imports: [CommonModule, AuthRoutingModule],
})
export class AuthModule {}
