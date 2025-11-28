import { Injectable } from "@angular/core";
import { finalize, Observable } from "rxjs";

@Injectable()
export class ScreenLockerService {
    
    private loadersBalance = 0;
    private loader: LoaderComponent;

    public withLoadingScreen<T>(apiObservable: Observable<T>): Observable<T> {
        this.showLoader();
        
        return apiObservable.pipe(
            finalize(() => {
                this.hideLoader();
            })
        );
    }

    private showLoader(): void {
        this.loadersBalance++;

        this.loader.showSelf();
    }

    private hideLoader(): void {
        this.loadersBalance--;

        if (this.loadersBalance <= 0) {
            this.loader.hideSelf();

            this.loadersBalance = 0;
        }
    }
}


// In other file

this._lockerService.withLoadingScreen(this._someApiService.get()).pipe(
    takeUntilDestroyed(this._destroyRef)
).subscribe(() => {
    // Some actions
});