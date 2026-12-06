import { DialogService } from 'primeng/dynamicdialog';
import { Core } from '../../../core/Servies/core';
import { Data } from './../../../core/Servies/data';
import { Component, OnInit, signal } from '@angular/core';
import { CreateDoctors } from '../create-doctors/create-doctors';
import { panel } from '../../../shared/servies/panel.service';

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
    private Panel: panel,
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
    this.Panel.openDialog(CreateDoctors, this.getAllDoctors);
  }
}
