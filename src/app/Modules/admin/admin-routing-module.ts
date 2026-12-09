import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainAdmin } from './main-admin/main-admin';
import { Doctors } from './doctors/doctors';
import { Receptionist } from './receptionist/receptionist';
import { Feedback } from './feedback/feedback';

const routes: Routes = [
  {
    path: '', component: MainAdmin,
    children:[
      {path:"", component:Doctors},
      {path:"receptionist", component:Receptionist},
      {path:"feedback", component:Feedback}
    ]

  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminRoutingModule {}
