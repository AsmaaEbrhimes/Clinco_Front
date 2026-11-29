import { Component, EventEmitter, OnInit, Output, signal } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  // =========================Output & Input=============================== //
  @Output() toggelMenue = new EventEmitter<boolean>();

  // =========================Functions=============================== //
  onToggelMenue() {
    this.toggelMenue.emit();
  }
}
