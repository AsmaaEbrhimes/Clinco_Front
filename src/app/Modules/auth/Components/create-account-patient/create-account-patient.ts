import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-create-account-patient',
  standalone: false,
  styleUrl: './create-account-patient.scss',
  templateUrl: './create-account-patient.html',
})
export class CreateAccountPatient implements OnInit {
  //=========================Implemantion===============================//
  ngOnInit(): void {
    this.getQueryParams();
    this.CreateForm();
  }

  constructor(private FB: FormBuilder) {}




  //=========================Varibels===============================//
  Form = signal<FormGroup>(new FormGroup({}));






  //=========================Funcrions===============================//

  getQueryParams() {
    // Implement your logic to get query parameters here
  }


  CreateForm() {
    this.Form.set(
      this.FB.group({
        id: [''],
        name: ['', [Validators.required]],
        age: [0, [Validators.required, Validators.min(0)]],
        phoneNumber: ['', [Validators.required, Validators.pattern(/^\+?[1-9]\d{1,14}$/)]],
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(6)]],
        role: ['', [Validators.required]],
      }),
    );
  }




  onSubmit() {
    if(this.Form().invalid){
      this.Form().markAllAsTouched();
      return;
    }
  }



  getControlName(controlName: string) {
    return this.Form().get(controlName);
  }
}
