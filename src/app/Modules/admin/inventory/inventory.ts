import { Component, OnInit, signal } from '@angular/core';
import { Data } from '../../../core/Servies/data';
import { panel } from '../../../shared/servies/panel.service';
import { Core } from '../../../core/Servies/core';
import { CreateInventory } from '../create-inventory/create-inventory';
import { EditQtyInInventory } from '../edit-qty-in-inventory/edit-qty-in-inventory';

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
    const now = new Date().getDate();
    const expiry = new Date(expiryDate).getDate();
    const diffDays = expiry == now || expiry < now;
    return diffDays;
  }

  OpenDilogInventory() {
    this.Panel.openDialog(CreateInventory, () => this.getAllInventory());
  }

  openDilogEditQuinity(item:any) {
    this.Panel.openDialog(EditQtyInInventory, () => this.getAllInventory() , item);
  }
}
