import {Injectable, signal} from '@angular/core';

/** Holds the last generated passwords, shared between the options and the results list. */
@Injectable({
  providedIn: 'root'
})
export class PasswordStateService {

  private readonly state = signal<string[]>([]);
  readonly passwords = this.state.asReadonly();

  set(passwords: string[]): void {
    this.state.set(passwords);
  }
}
