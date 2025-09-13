import { Injectable } from "@angular/core";
import { Subject } from "rxjs";

@Injectable({
    providedIn: 'root'
})

export class LoaderService{

    private isLoading$ = new Subject<boolean>()
    isLoadingObs$ = this.isLoading$.asObservable()
    constructor() { }
    isLoadingEmmiter(flag: boolean) {
        this.isLoading$.next(flag)
    }
}