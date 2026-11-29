import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./Modules/auth/auth-module').then((m) => m.AuthModule),
  },

   {
    path: 'Admin',
    loadChildren: () => import('./Modules/admin/admin-module').then((m) => m.AdminModule),
  },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
