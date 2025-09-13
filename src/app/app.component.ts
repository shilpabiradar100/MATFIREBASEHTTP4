import { Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
import { SnackBarService } from './shared/services/snackbar.service';
import { LoaderService } from './shared/services/loader.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
  title = 'MATFIREBASEHTTP';
  isLoading : boolean = false
  private _loaderService  = inject(LoaderService)
  openSideBar(sideBar:any){ 
    sideBar.open()
    
  }
  ngOnInit(): void {
    this._loaderService.isLoadingObs$.subscribe(res =>{
      this.isLoading = res
    })
  }
}
