import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaginatorModule } from 'primeng/paginator';
import { AdminRoutingModule } from './admin-routing-module';
import { MainAdmin } from './main-admin/main-admin';
import { SharedModule } from '../../shared/shared-module';
import { CreateDoctors } from './create-doctors/create-doctors';
import { Doctors } from './doctors/doctors';
import { AngularSvgIconModule } from 'angular-svg-icon';
import { DialogService } from 'primeng/dynamicdialog';
import { SelectModule } from 'primeng/select';
import { Receptionist } from './receptionist/receptionist';
import { ReactiveFormsModule } from '@angular/forms';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { AddResptiont } from './add-resptiont/add-resptiont';
import { Feedback } from './feedback/feedback';
import { Inventory } from './inventory/inventory';
import { CreateInventory } from './create-inventory/create-inventory';
import { EditQtyInInventory } from './edit-qty-in-inventory/edit-qty-in-inventory';

@NgModule({
  declarations: [
    MainAdmin,
    CreateDoctors,
    Doctors,
    Receptionist,
    AddResptiont,
    Feedback,
    Inventory,
    CreateInventory,
    EditQtyInInventory,
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    SharedModule,
    AngularSvgIconModule,
    SelectModule,
    ReactiveFormsModule,
    PaginatorModule,
  ],
  providers: [DialogService],
})
export class AdminModule {}
