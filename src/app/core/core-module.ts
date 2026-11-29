import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { AuthInterceptor } from './Interceptor/authcathion.interceptor';
import { LoaderInterceptor } from './Interceptor/loding-spaner.interceptor';
import { SuccessInterceptor } from './Interceptor/Sussess.interceptor';
import { ErrorInterceptor } from './Interceptor/Error.interceptor';

@NgModule({
  declarations: [],
   imports: [CommonModule],
    providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true,
    },

    {
      provide: HTTP_INTERCEPTORS,
      useClass: LoaderInterceptor,
      multi: true,
    },

    {
      provide: HTTP_INTERCEPTORS,
      useClass: SuccessInterceptor,
      multi: true,
    },

      {
      provide: HTTP_INTERCEPTORS,
      useClass: ErrorInterceptor,
      multi: true,
    }
  ],
})
export class CoreModule {}
