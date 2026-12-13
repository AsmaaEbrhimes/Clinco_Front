import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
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
      this.CreateForm()
  }


  constructor(
    private FB: FormBuilder,
    private Data: Data,
  ) {}

  //=========================Varibels===============================//
  Form = signal<FormGroup>(new FormGroup({}));
  gender = signal<any[]>([]);

  //=========================Funcrions===============================//

CreateForm(){

}




  getControlName(controlName: string) {
    return this.Form().get(controlName);
  }

}
