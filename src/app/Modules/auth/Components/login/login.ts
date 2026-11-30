import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { Data } from './../../../../core/Servies/data';

@Component({
  selector: 'app-login',
  standalone: false,
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login implements OnInit {
  //=========================Implemantion===============================//
  ngOnInit(): void {
    this.CreateForm();
    this.getQueryParams();
  }

  constructor(
    private FB: FormBuilder,
    private ActivatedRoute: ActivatedRoute,
    private Data: Data,
    private Route:Router
  ) {}

  //=========================Varibels===============================//
  Form = signal<FormGroup>(new FormGroup({}));

  //=========================Funcrions===============================//

  getQueryParams() {
    this.ActivatedRoute.queryParams.subscribe((param: Params) => {
      this.Form().get('role')?.setValue(param['role']);
    });
  }

  CreateForm() {
    this.Form.set(
      this.FB.group({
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

    this.Data.post('Auth/Login', this.Form()?.value).subscribe((res:any) => {
      sessionStorage.setItem("token",res.token)
      this.Route.navigate(['/Admin'])
    });
  }

  getControlName(controlName: string) {
    return this.Form().get(controlName);
  }
}
