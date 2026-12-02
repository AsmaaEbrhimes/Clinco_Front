import { inject, Injectable } from '@angular/core';
import { Data } from '../../core/Servies/data';
import { map, shareReplay, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class panel {
  private dataService = inject(Data);

  public readonly Roles$ = this.dataService.get('Genral/Roles').pipe(
    map((res: any) => res),
    shareReplay(1),
  );


    public readonly Gender$ = this.dataService.get('Genral/Gender').pipe(
    map((res: any) => res),
    shareReplay(1),
  );
}
