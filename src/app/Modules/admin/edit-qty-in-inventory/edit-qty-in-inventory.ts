import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { Data } from '../../../core/Servies/data';

@Component({
  selector: 'app-edit-qty-in-inventory',
  standalone: false,
  styleUrl: './edit-qty-in-inventory.scss',
  templateUrl: './edit-qty-in-inventory.html',
})
export class EditQtyInInventory {
  // ==========================Implemantion===============================//
  constructor(
    private Data: Data,
    private FB: FormBuilder,
  ) {}

  private config = inject(DynamicDialogConfig);
  public ref = inject(DynamicDialogRef);

  //=========================Varibels===============================//
  Form = signal<FormGroup>(new FormGroup({}));

  //=========================Funcrions===============================//
}
