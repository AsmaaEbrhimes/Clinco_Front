import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing-module';
import { MainAdmin } from './main-admin/main-admin';
import { SharedModule } from '../../shared/shared-module';
import { CreateDoctors } from './create-doctors/create-doctors';
import { Doctors } from './doctors/doctors';
import { AngularSvgIconModule } from 'angular-svg-icon';
import { DialogService } from 'primeng/dynamicdialog';

@NgModule({
  declarations: [MainAdmin, CreateDoctors, Doctors],
  imports: [CommonModule, AdminRoutingModule, SharedModule , AngularSvgIconModule],
  providers: [DialogService],
})
export class AdminModule {}
