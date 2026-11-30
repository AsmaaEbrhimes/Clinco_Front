import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
})
export class Dashboard {
   status_toggel = signal<boolean>(false);

  onToggelMenue(): void {
    this.status_toggel.update((value) => !value);
  }

  onCloseMenue(event: boolean): void {
    this.status_toggel.set(event);
  }
}
