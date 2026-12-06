import { Component , inject} from '@angular/core';
import { DynamicDialogRef } from 'primeng/dynamicdialog';

@Component({
  selector: 'app-add-resptiont',
  standalone: false,
  styleUrl: './add-resptiont.scss',
  templateUrl: './add-resptiont.html',
})
export class AddResptiont {
    public ref = inject(DynamicDialogRef);

}
