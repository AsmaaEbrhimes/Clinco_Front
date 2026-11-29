import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-roles',
  standalone: false,
  styleUrl: './roles.scss',
  templateUrl: './roles.html',
})
export class Roles {
  roles: any[] = [
    {
      key: 'patient',
      title: 'Patient',
      desc: 'Book appointments and easily track your medical file, lab results and prescriptions.',
      c1: '#38bdf8',
      c2: '#6366f1',
      route: '/login',
      icon: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c0-4.4 3.6-7 8-7s8 2.6 8 7',
    },
    {
      key: 'doctor',
      title: 'Doctor',
      desc: 'Manage your schedule, examine patients, and write diagnoses and prescriptions in one place.',
      c1: '#10b981',
      c2: '#06b6d4',
      route: '/login',
      icon: 'M6 3v6a5 5 0 0 0 10 0V3M11 14v2a4 4 0 0 0 8 0v-1M19 11a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
    },
    {
      key: 'receptionist',
      title: 'Receptionist',
      desc: 'Organize bookings, welcome patients, and manage the waiting list and payments.',
      c1: '#f59e0b',
      c2: '#ef4444',
      route: '/login',
      icon: 'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM3 9h18M8 2v4M16 2v4',
    },
    {
      key: 'admin',
      title: 'Admin',
      desc: 'Full control over users, permissions, reports and system settings.',
      c1: '#a855f7',
      c2: '#ec4899',
      route: '/login',
      icon: 'M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6l8-3zM9 12l2 2 4-4',
    },
  ];
  selected: any | null = null;

  constructor(private router: Router) {}

  select(role: any) {
    this.selected = role;
  }

  continue() {
    if (!this.selected) return;
    this.router.navigate([this.selected.route], {
      queryParams: { role: this.selected.title },
    });
  }

  signUp() {
    this.router.navigate(['/accountPatients'], {
      queryParams: { role: this.selected.title },
    });
  }

  onMove(e: MouseEvent) {
    const el = e.currentTarget as HTMLElement;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  }
}
