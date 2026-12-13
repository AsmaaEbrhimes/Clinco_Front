import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DynamicDialogRef } from 'primeng/dynamicdialog';
import { Data } from '../../../core/Servies/data';

@Component({
  selector: 'app-create-inventory',
  standalone: false,
  styleUrl: './create-inventory.scss',
  templateUrl: './create-inventory.html',
})
export class CreateInventory implements OnInit {
  //=========================Implemantion===============================//
  public ref = inject(DynamicDialogRef);

  ngOnInit(): void {
    this.CreateForm();
  }

  constructor(
    private FB: FormBuilder,
    private Data: Data,
  ) {}

  //=========================Varibels===============================//
  Form = signal<FormGroup>(new FormGroup({}));

  //=========================Funcrions===============================//

  CreateForm() {
    this.Form.set(
      this.FB.group({
        id: 0,
        name: ['', Validators.required],
        quantity: ['', Validators.required],
        status: ['Available'],
        createdAt: ['', Validators.required],
        expiryDate: ['', Validators.required],
      }),
    );
  }

  onSubmit() {
    if (this.Form().invalid) {
      this.Form().markAllAsTouched();
      return;
    }
    this.Data.post('Inventory', this.Form().value).subscribe((res) => {
      this.ref.close('success');
      this.Form().reset();
    });
  }

  getControlName(controlName: string) {
    return this.Form().get(controlName);
  }
}
