import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { Data } from '../../../core/Servies/data';
import { panel } from '../../../shared/servies/panel.service';

@Component({
  selector: 'app-create-doctors',
  standalone: false,
  styleUrl: './create-doctors.scss',
  templateUrl: './create-doctors.html',
})
export class CreateDoctors implements OnInit {
  // ==========================Implemantion===============================//
  ngOnInit(): void {
    this.CreateForm();
    this.getRole();
    this.getGender();
  }

  constructor(
    private Data: Data,
    private FB: FormBuilder,
    private panel: panel,
  ) {}

  private config = inject(DynamicDialogConfig);
  public ref = inject(DynamicDialogRef);

  //=========================Varibels===============================//
  Form = signal<FormGroup>(new FormGroup({}));
  roles = signal<any[]>([]);
  gender = signal<any[]>([]);

  //=========================Funcrions===============================//

  getRole() {
    this.panel.Roles$.subscribe((res: any) => {
      this.roles.set(res);
    });
  }

  getGender() {
    this.panel.Gender$.subscribe((res: any) => {
      this.gender.set(res);
    });
  }

  CreateForm() {
    this.Form.set(
      this.FB.group({
        Name: ['', Validators.required],
        Gender: ['', Validators.required],
        Email: ['', [Validators.required, Validators.email]],
        Password: ['', Validators.required],
        PhoneNumber: ['', Validators.required],
        GraduationCertificate: ['', Validators.required],
        Img: ['', Validators.required],
        YearsOfExperiense: ['', Validators.required],
        NationalIdNumber: ['', Validators.required],
        Spesiallist: ['', Validators.required],
        Role: ['', Validators.required],
      }),
    );
  }

  onProfileImageChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.Form().get('Img')?.setValue(file);
    }
  }

  onProfileCertitficate(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.Form().get('GraduationCertificate')?.setValue(file);
    }
  }

  onSubmit() {
    if (this.Form().invalid) {
      this.Form().markAllAsTouched();
      return;
    }

    const formData = new FormData();
    Object.keys(this.Form().value).forEach((key) => {
      formData.append(key, this.Form().get(key)?.value);
    });

    this.Data.post('AcountDoctor/AddDoctor', formData).subscribe({
      next: (res: any) => {
        this.ref.close('success');
        this.Form().reset();
      }
    });
  }


   getControlName(controlName: string) {
    return this.Form().get(controlName);
  }
}
