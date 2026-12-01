import { DialogService } from 'primeng/dynamicdialog';
import { Core } from '../../../core/Servies/core';
import { Data } from './../../../core/Servies/data';
import { Component, OnInit, signal } from '@angular/core';
import { CreateDoctors } from '../create-doctors/create-doctors';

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

  constructor(
    private Data: Data,
    private Core: Core,
    private dialogService: DialogService,
  ) {}

  data = signal<any>([]);
  pageNumber = signal<number>(1);

  getAllDoctors() {
    let params = {
      pageNumber: this.pageNumber(),
    };

    this.Data.get('AcountDoctor/GetAllDoctors', params).subscribe((res: any) => {
      this.data.set(res?.items);
      this.Core.originalDataStore.set(res?.items);
      this.bodyTabel();
    });
  }

  bodyTabel() {
    return [
      { key: 'Doctor', value: 'name', type: 'template' },
      { key: 'Spesiallist', value: 'spesiallist', type: 'template' },
      { key: 'Img', value: 'img', type: 'template' },
      { key: 'Phone Number', value: 'phoneNumber' },
      { key: 'years Of Experiense', value: 'yearsOfExperiense', type: 'template' },
      { key: 'Certificate', value: 'graduationCertificatePath', type: 'template' },
      { key: 'national Id Number', value: 'nationalIdNumber' },
    ];
  }

  onPageChanges(event: any) {
    this.pageNumber.set(event);
    this.getAllDoctors();
  }





   onOpenDilogAddDoctors() {
    const ref: any = this.dialogService.open(CreateDoctors, {
      width: '90%',
      style: {
        'max-width': '800px',
        width: '100%',
        'max-height': '100vh',
      },
      data: this.data(),
      modal: true,
      showHeader: false,
      baseZIndex: 99999999,
      contentStyle: {

        padding: '0',
        'overflow-y': 'auto',
        height: 'auto',
      },
    });

    ref.onClose.subscribe((message: any) => {
      if (message === 'success') {
        this.getAllDoctors();
      }
    });
  }

}
