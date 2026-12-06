import { inject, Injectable, Type } from '@angular/core';
import { Data } from '../../core/Servies/data';
import { map, shareReplay, take } from 'rxjs';
import { DialogService, DynamicDialogConfig } from 'primeng/dynamicdialog';

@Injectable({
  providedIn: 'root',
})
export class panel {
  private dataService = inject(Data);
  private dialogService = inject(DialogService);

  public readonly Roles$ = this.dataService.get('Genral/Roles').pipe(
    map((res: any) => res),
    shareReplay(1),
  );

  public readonly Gender$ = this.dataService.get('Genral/Gender').pipe(
    map((res: any) => res),
    shareReplay(1),
  );

  openDialog(component: Type<any>, onSuccess?: () => void, data?: unknown) {
    const config: DynamicDialogConfig = {
      width: '90%',
      style: {
        'max-width': '500px',
        width: '100%',
        'max-height': '100vh',
      },
      data,
      modal: true,
      showHeader: false,
      baseZIndex: 99999999,
      contentStyle: {
        padding: '0',
        'overflow-y': 'auto',
        height: 'auto',
      },
    };

    const ref = this.dialogService.open(component, config);

    ref?.onClose.pipe(take(1)).subscribe((message: unknown) => {
      if (message === 'success') {
        onSuccess?.();
      }
    });
  }
}
