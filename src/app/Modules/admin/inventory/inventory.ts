import { Component, OnInit, signal } from '@angular/core';
import { Data } from '../../../core/Servies/data';
import { panel } from '../../../shared/servies/panel.service';
import { Core } from '../../../core/Servies/core';

@Component({
  selector: 'app-inventory',
  standalone: false,
  styleUrl: './inventory.scss',
  templateUrl: './inventory.html',
})
export class Inventory implements OnInit {
  //=========================Implemantion===============================//

  ngOnInit(): void {
    this.getAllInventory();
  }

  constructor(
    private Data: Data,
    private Core: Core,
    private Panel: panel,
  ) {}

  //=========================Varibels===============================//
  data = signal<any>([]);
  pageNumber = signal<number>(1);

  //=========================Functions===============================//

  getAllInventory() {
    let params = {
      pageNumber: this.pageNumber(),
    };

    this.Data.get('Inventory', params).subscribe((res: any) => {
      this.data.set(res?.items);
      this.Core.originalDataStore.set(res?.items);
      this.bodyTabel();
    });
  }

  bodyTabel() {
    return [
      { key: 'Inventory', value: 'name' },
      { key: 'Quantity', value: 'quantity', type: 'template' },
      { key: 'Status', value: 'status', type: 'template' },
      { key: 'CreatedAt', value: 'createdAt', type: 'template' },
      { key: 'ExpiryDate', value: 'expiryDate', type: 'template' },
    ];
  }

  onPageChanges(event: any) {
    this.pageNumber.set(event);
    this.getAllInventory();
  }

  isExpiringSoon(expiryDate?: string): boolean {
    if (!expiryDate) return false;
    const now = new Date().getTime();
    const expiry = new Date(expiryDate).getTime();
    const diffDays = (expiry - now) / (1000 * 60 * 60 * 24);
    return diffDays > 0 && diffDays <= 30;
  }
}
