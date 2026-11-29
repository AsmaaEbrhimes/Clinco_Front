import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-main-admin',
  standalone: false,
  styleUrl: './main-admin.scss',
  templateUrl: './main-admin.html',
})
export class MainAdmin {
   status_toggel = signal<boolean>(false);

  onToggelMenue(): void {
    this.status_toggel.update((value) => !value);
  }

  onCloseMenue(event: boolean): void {
    this.status_toggel.set(event);
  }
}
