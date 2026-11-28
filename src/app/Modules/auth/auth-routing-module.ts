import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Roles } from './Components/roles/roles';
import { Login } from './Components/login/login';

const routes: Routes = [
  { path: '', component: Roles },
  { path: 'login', component: Login }

];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AuthRoutingModule {}
