import { Injectable } from '@angular/core';

/** Abstração fina sobre `localStorage` para facilitar testes e futuras trocas de backend. */
@Injectable({ providedIn: 'root' })
export class LocalStorageService {
  getItem(key: string): string | null {
    if (typeof localStorage === 'undefined') {
      return null;
    }
    return localStorage.getItem(key);
  }

  setItem(key: string, value: string): void {
    localStorage.setItem(key, value);
  }

  removeItem(key: string): void {
    localStorage.removeItem(key);
  }
}
