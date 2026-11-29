import {Injectable} from '@angular/core';
import {BehaviorSubject} from 'rxjs';

/** Holds the last generated passwords, shared between the options and the results list. */
@Injectable({
  providedIn: 'root'
})
export class PasswordStateService {

  private readonly passwords = new BehaviorSubject<string[]>([]);
  readonly passwords$ = this.passwords.asObservable();

  set(passwords: string[]): void {
    this.passwords.next(passwords);
  }
}
