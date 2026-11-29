import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing-module';
import { MainAdmin } from './main-admin/main-admin';
import { SharedModule } from '../../shared/shared-module';

@NgModule({
  declarations: [MainAdmin],
  imports: [CommonModule, AdminRoutingModule , SharedModule],
})
export class AdminModule {}
