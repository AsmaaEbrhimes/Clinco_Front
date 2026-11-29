import { Data } from './../../../../core/Servies/data';
import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Params } from '@angular/router';

@Component({
  selector: 'app-create-account-patient',
  standalone: false,
  styleUrl: './create-account-patient.scss',
  templateUrl: './create-account-patient.html',
})
export class CreateAccountPatient implements OnInit {
  //=========================Implemantion===============================//
  ngOnInit(): void {
    this.CreateForm();
    this.getQueryParams();
  }

  constructor(
    private FB: FormBuilder,
    private ActivatedRoute: ActivatedRoute,
    private Data:Data
  ) {}

  //=========================Varibels===============================//
  Form = signal<FormGroup>(new FormGroup({}));

  //=========================Funcrions===============================//

  getQueryParams() {
    this.ActivatedRoute.queryParams.subscribe((param: Params) => {
      this.Form().get('role')?.setValue(param['role'])
    });
  }

  CreateForm() {
    this.Form.set(
      this.FB.group({
        id: 0,
        name: ['', [Validators.required]],
        age: [0, [Validators.required, Validators.min(0)]],
        phoneNumber: ['', [Validators.required,Validators.pattern(/^(?:\+20|0)?1[0125]\d{8}$/)]],
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(6)]],
        role: ['', [Validators.required]],
      }),
    );
  }

  onSubmit() {
    if (this.Form().invalid) {
      this.Form().markAllAsTouched();
      return;
    }

    this.Data.post("AuthPatient/RegisterPatient", this.Form()?.value).subscribe((res)=>{

    })
  }

  getControlName(controlName: string) {
    return this.Form().get(controlName);
  }
}
