import { Core } from '../../../core/Servies/core';
import { Data } from './../../../core/Servies/data';
import { Component, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-doctors',
  standalone: false,
  styleUrl: './doctors.scss',
  templateUrl: './doctors.html',
})
export class Doctors implements OnInit {
  ngOnInit(): void {
    this.getAllDoctors();
  }

  constructor(private Data: Data , private Core:Core) {}

  data = signal<any>([]);
  pageNumber = signal<number>(1);

  getAllDoctors() {
    let params = {
      pageNumber: this.pageNumber(),
    };

    this.Data.get('AcountDoctor/GetAllDoctors', params).subscribe((res:any) => {
      this.data.set(res?.items);
      this.Core.originalDataStore.set(res?.items)
      this.bodyTabel();
    });
  }

  bodyTabel() {
    return [
      { key: 'Graduation CertificatePath', value: 'graduationCertificatePath',  type: 'template' },
      { key: 'Img', value: 'img' ,  type: 'template' },
      { key: 'Full Name', value: 'name' },
      { key: 'Email', value: 'email' },
      { key: 'Phone Number', value: 'phoneNumber' },
      { key: 'years Of Experiense', value: 'yearsOfExperiense'},
      { key: 'national Id Number', value: 'nationalIdNumber'},
      { key: 'Spesiallist', value: 'spesiallist'},
    ];
  }

  onPageChanges(event: any) {
    this.pageNumber.set(event);
    this.getAllDoctors();
  }
}

