import { Component, OnInit, signal } from '@angular/core';
import { Data } from '../../../core/Servies/data';
import { Core } from '../../../core/Servies/core';
import { DialogService } from 'primeng/dynamicdialog';

@Component({
  selector: 'app-receptionist',
  standalone: false,
  styleUrl: './receptionist.scss',
  templateUrl: './receptionist.html',
})
export class Receptionist implements OnInit {
  ngOnInit(): void {
      this.getAllReceptionist();
    }

    constructor(
      private Data:Data,
      private Core: Core,
      private dialogService: DialogService,
    ) {}

    data = signal<any>([]);
    pageNumber = signal<number>(1);

    getAllReceptionist() {
      let params = {
        pageNumber: this.pageNumber(),
      };

      this.Data.get('Admin/GetAllRecptiont', params).subscribe((res: any) => {
        this.data.set(res?.items);
        this.Core.originalDataStore.set(res?.items);
        this.bodyTabel();
      });
    }

    bodyTabel() {
      return [
        { key: 'Doctor', value: 'name', type: 'template' },

      ];
    }

    onPageChanges(event: any) {
      this.pageNumber.set(event);
      this.getAllReceptionist();
    }
}
