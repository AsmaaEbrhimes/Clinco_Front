import { Component, OnInit, signal } from '@angular/core';
import { Data } from '../../../core/Servies/data';
import { Core } from '../../../core/Servies/core';
import { ConfirmationDelted } from '../../../shared/confirmation-deleted/confirmation-deleted';
import { AnonymousSubject } from 'rxjs/internal/Subject';
import { DialogService } from 'primeng/dynamicdialog';

@Component({
  selector: 'app-feedback',
  standalone: false,
  styleUrl: './feedback.scss',
  templateUrl: './feedback.html',
})
export class Feedback implements OnInit {
  ngOnInit(): void {
    this.getAllReviews();
  }

  constructor(
    private Data: Data,
    private Core: Core,
    private dialogService: DialogService,
  ) {}

  data = signal<any>([]);
  rows: number = 1;
  totalRecords = 0;
  currentPage = 1;
  first: number = 0;

  getAllReviews() {
    let params = {
      pageNumber: this.rows,
    };

    this.Data.get('Admin/GetAllReviews', params).subscribe((res: any) => {
      this.data.set(res?.items);
      this.totalRecords = res?.totalCount;
      this.Core.originalDataStore.set(res?.items);
    });
  }

  onPageChange(event: any) {
    this.first = event.first;
    this.rows = event.rows;
    this.currentPage = Math.floor(event.first / event.rows) + 1;
    this.getAllReviews();
  }

  getStars(rating?: number): number[] {
    return Array(rating || 0).fill(0);
  }

  onDeleteReview(id: any) {
    let ref: any = this.dialogService.open(ConfirmationDelted, {
      width: '25rem',
      modal: true,
      showHeader: false,
      baseZIndex: 9999999999,
      contentStyle: {
        'border-radius': '24px',
        'text-align': 'center',
      },
    });

    ref.onClose.subscribe((res: boolean) => {
      if (res) {
        this.Data.delete(`Admin/DeleteReview${id}`).subscribe({
          next: () => {
            this.getAllReviews();
          },
        });
      }
    });
  }
}
