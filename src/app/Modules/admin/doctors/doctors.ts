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

  constructor(private Data: Data) {}

  data = signal<any>([]);
  pageNumber = signal<number>(1);

  getAllDoctors() {
    let params = {
      pageNumber: this.pageNumber(),
    };

    this.Data.get('AcountDoctor/GetAllDoctors', params).subscribe((res:any) => {
      this.data.set(res?.items);
      this.bodyTabel();
    });
  }

  bodyTabel() {
    return [
      { key: 'Full Name', value: 'fullName' },
      { key: 'National ID', value: 'nationalId' },
      { key: 'Phone Number', value: 'phoneNumber' },
      { key: 'Created At', value: 'createdAt', type: 'date', format: 'dd/MM/yyyy' },
    ];
  }

  onPageChanges(event: any) {
    this.pageNumber.set(event);
    this.getAllDoctors();
  }
}
