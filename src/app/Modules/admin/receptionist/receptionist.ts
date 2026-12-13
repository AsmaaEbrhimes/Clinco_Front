import { panel } from '../../../shared/servies/panel.service';
import { Component, OnInit, signal } from '@angular/core';
import { Data } from '../../../core/Servies/data';
import { Core } from '../../../core/Servies/core';
import { AddResptiont } from '../add-resptiont/add-resptiont';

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
    private Data: Data,
    private Core: Core,
    private panel: panel,
  ) {}

  data = signal<any>([]);
  pageNumber = signal<number>(1);
  shownIds = signal(new Set<string | number>());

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
      { key: 'Receptionist', value: 'name', type: 'template' },
      { key: 'Age', value: 'age', type: 'template' },
      { key: 'Email', value: 'email' },
      { key: 'Phone', value: 'phoneNumber', type: 'template' },
      { key: 'National ID', value: 'nationalIdNumber', type: 'template' },
    ];
  }

  onPageChanges(event: any) {
    this.pageNumber.set(event);
    this.getAllReceptionist();
  }

  isShown(key: string | number) {
    return this.shownIds().has(key);
  }

  toggleId(key: string | number) {
    this.shownIds.update((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  }

  maskId(val: string | number) {
    const str = String(val);
    return str.length > 6 ? `${str.slice(0, 3)} •••• •••• ${str.slice(-3)}` : '••••';
  }

  OpenDilogResptiont() {
    this.panel.openDialog(AddResptiont, () =>  this.getAllReceptionist());
  }
}
