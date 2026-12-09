import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DynamicDialogRef } from 'primeng/dynamicdialog';
import { Data } from '../../../core/Servies/data';
import { panel } from '../../../shared/servies/panel.service';

@Component({
  selector: 'app-add-resptiont',
  standalone: false,
  styleUrl: './add-resptiont.scss',
  templateUrl: './add-resptiont.html',
})
export class AddResptiont implements OnInit {
  //=========================Implemantion===============================//
  public ref = inject(DynamicDialogRef);

  ngOnInit(): void {
    this.getGender();
    this.CreateForm();
  }

  constructor(
    private FB: FormBuilder,
    private Data: Data,
    private panel: panel,
  ) {}

  //=========================Varibels===============================//
  Form = signal<FormGroup>(new FormGroup({}));
  gender = signal<any[]>([]);

  //=========================Funcrions===============================//

  getGender() {
    this.panel.Gender$.subscribe((res: any) => {
      this.gender.set(res);
    });
  }

  CreateForm() {
    this.Form.set(
      this.FB.group({
        id: 0,
        name: ['', Validators.required],
        age: ['', Validators.required],
        role: ['Receptionist'],
        gender: ['', Validators.required],
        email: ['', Validators.required],
        password: ['', Validators.required],
        phoneNumber: ['', Validators.required],
        nationalIdNumber: ['', Validators.required],
      }),
    );
  }

  onSubmit() {
    if (this.Form().invalid) {
      this.Form().markAllAsTouched();
      return
    }

    this.Data.post('Admin/AddRecptiont', this.Form().value).subscribe((res) => {
      this.ref.close('success');
      this.Form().reset();
    });
  }

  getControlName(controlName: string) {
    return this.Form().get(controlName);
  }
}
