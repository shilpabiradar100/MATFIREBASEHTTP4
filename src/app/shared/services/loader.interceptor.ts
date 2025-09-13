import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { finalize, Observable } from 'rxjs';
import { LoaderService } from './loader.service';

@Injectable()
export class LoaderInterceptor implements HttpInterceptor {

  constructor(private _loaderService :LoaderService) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    ///loader start
    this._loaderService.isLoadingEmmiter(true)
    return next.handle(request)
      .pipe(
        finalize(() => {
          //loader stop
          this._loaderService.isLoadingEmmiter(false)
        })
      )
    
  }
}
