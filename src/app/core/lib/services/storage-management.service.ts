import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { StorageActions, StorageKeys } from '../enums/storage-keys.enum';

@Injectable({
  providedIn: 'root',
})
export class StorageManagementService {
  storageAction$: Subject<{ key: StorageActions; value: any }> = new Subject<{
    key: StorageActions;
    value: any;
  }>();


  getItem(key: StorageKeys): string {
    const value = localStorage.getItem(key);
    return value || '';
  }

  getComplexItem<T>(key: StorageKeys, returnIfNotFound?: T): T {
    const value = localStorage.getItem(key);
    if (value) {
      return (JSON.parse(value) as T);
    } else {
      return returnIfNotFound ? returnIfNotFound : ({} as T);
    }
  }

  setItem(key: StorageKeys, value: string): void {
    localStorage.setItem(key, value);
  }

  setComplexItem<T>(key: StorageKeys, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
  }

  removeItem(key: StorageKeys): void {
    localStorage.removeItem(key);
  }

  clearStorage() {
    localStorage.clear();
  }
}
