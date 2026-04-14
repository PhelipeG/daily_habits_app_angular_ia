import { Injectable, inject } from '@angular/core';
import { LocalStorageService } from '@core/storage/local-storage.service';

const ONBOARDING_DONE_KEY = 'habitos_onboarding_done_v1';

@Injectable({ providedIn: 'root' })
export class OnboardingService {
  private readonly storage = inject(LocalStorageService);

  hasCompleted(): boolean {
    return this.storage.getItem(ONBOARDING_DONE_KEY) === '1';
  }

  complete(): void {
    this.storage.setItem(ONBOARDING_DONE_KEY, '1');
  }
}
