import { Component, EventEmitter, HostListener, Input, Output, signal } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sidenav',
  standalone: false,
  styleUrl: './sidenav.scss',
  templateUrl: './sidenav.html',
})
export class Sidenav {
 constructor(
    private Router: Router,
  ) {}
  isMobileOrTablet = signal(false);
    status_toggel = signal(true);


  @Output() CloseOPen = new EventEmitter<boolean>();

  @Input()
  set StatusMenue(value: boolean) {
    this.status_toggel.set(value);
  }

  ngOnInit(): void {
    this.checkScreenSize();
  }

  @HostListener('window:resize')
  onResize(): void {
    this.checkScreenSize();
  }

  private checkScreenSize(): void {
    this.isMobileOrTablet.set(window.innerWidth <= 1200);
  }

  onCloselMenue(): void {
    this.CloseOPen.emit(!this.status_toggel());
  }

  List_Menue = [
    {
      name: 'Overview',
      Route: '/ContentDashboard',
    },
    {
      name: 'Paying bills',
      Route: '/ContentDashboard/paying_bills',
    },
    {
      name: 'Cards',
      Route: '/ContentDashboard/cards',
    },
    {
      name: 'Customers',
      Route: '/ContentDashboard/custmers',
    },
    {
      name: 'Loans',
      Route: '/ContentDashboard/loans',
    },
    {
      name: 'Notifications',
      Route: 'notifications',
    },

    {
      name: 'Transactions',
      Route: 'transactions',
    },
  ];

  onLogOut() {
    sessionStorage.clear();
  }
}
