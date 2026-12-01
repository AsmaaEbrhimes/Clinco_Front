import { Component ,inject } from '@angular/core';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';

@Component({
  selector: 'app-create-doctors',
  standalone: false,
  styleUrl: './create-doctors.scss',
  templateUrl: './create-doctors.html',
})
export class CreateDoctors {
    // ==========================Implemantion===============================//
  private config = inject(DynamicDialogConfig);
  public ref = inject(DynamicDialogRef);
}
