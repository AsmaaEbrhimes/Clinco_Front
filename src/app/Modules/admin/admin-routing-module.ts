import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainAdmin } from './main-admin/main-admin';
import { CreateDoctors } from './create-doctors/create-doctors';
import { Doctors } from './doctors/doctors';

const routes: Routes = [
  {
    path: '', component: MainAdmin,
    children:[
      {path:"", component:Doctors}
    ]

  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminRoutingModule {}
