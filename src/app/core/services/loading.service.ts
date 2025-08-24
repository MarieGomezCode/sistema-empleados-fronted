// src/app/core/services/loading.service.ts (nuevo servicio)
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoadingService {
  private loadingCount = 0;
  private loadingSubject = new BehaviorSubject<boolean>(false);

  public loading$ = this.loadingSubject.asObservable();

  show(): void {
    this.loadingCount++;
    this.updateLoadingStatus();
  }

  hide(): void {
    if (this.loadingCount > 0) {
      this.loadingCount--;
    }
    this.updateLoadingStatus();
  }

  private updateLoadingStatus(): void {
    this.loadingSubject.next(this.loadingCount > 0);
  }
}