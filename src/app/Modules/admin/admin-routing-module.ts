import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainAdmin } from './main-admin/main-admin';

const routes: Routes = [
  { path: '', component: MainAdmin}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminRoutingModule {}
