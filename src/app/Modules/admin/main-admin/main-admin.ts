import { Component } from '@angular/core';

@Component({
  selector: 'app-main-admin',
  standalone: false,
  styleUrl: './main-admin.scss',
  templateUrl: './main-admin.html',
})
export class MainAdmin {
  Admin = [
    {Name:"Doctors",Icon:"/Icons/healthicons--doctor-female-outline.svg",Route:"/Admin"},
    {Name:"Receptionist",Icon:"/Icons/icon-park-outline--appointment.svg",Route:"/Admin/receptionist"},
    {Name:"Feedback",Icon:"/Icons/codicon--feedback.svg",Route:"/Admin/feedback"},
    {Name:"Inventory",Icon:"/Icons/si--ai-inventory-line.svg",Route:"/Admin/inventory"},
    {Name:"patients",Icon:"/Icons/guidance--in-patient.svg",Route:""},
  ];
}
