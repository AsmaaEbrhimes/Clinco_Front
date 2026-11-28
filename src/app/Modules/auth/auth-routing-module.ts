import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Roles } from './Components/roles/roles';
import { Login } from './Components/login/login';
import { CreateAccountPatient } from './Components/create-account-patient/create-account-patient';

const routes: Routes = [
  { path: '', component: Roles },
  { path: 'login', component: Login },
  { path: 'accountPatients', component: CreateAccountPatient },

];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AuthRoutingModule {}


