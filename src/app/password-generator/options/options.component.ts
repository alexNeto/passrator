import {Component, computed, inject, signal} from '@angular/core';
import {PassProperties} from '../../services/pass-generator/passProperties';
import {PassGeneratorService} from '../../services/pass-generator/pass-generator.service';
import {PasswordStateService} from '../../services/pass-generator/password-state.service';

type CharType = 'hasLowerCase' | 'hasNumbers' | 'hasUpperCase' | 'hasSpecialCharacters';

@Component({
  selector: 'app-options',
  templateUrl: './options.component.html',
})
export class OptionsComponent {

  private readonly passGeneratorService = inject(PassGeneratorService);
  private readonly passwordState = inject(PasswordStateService);

  /** Default options: the single source of truth for the form. */
  readonly options = signal<PassProperties>({
    quantity: 10,
    length: 8,
    hasLowerCase: true,
    hasUpperCase: false,
    hasNumbers: true,
    hasSpecialCharacters: false
  });

  readonly charTypes: { key: CharType, label: string }[] = [
    {key: 'hasLowerCase', label: 'Lowercase'},
    {key: 'hasNumbers', label: 'Numbers'},
    {key: 'hasUpperCase', label: 'Uppercase'},
    {key: 'hasSpecialCharacters', label: 'Symbols'},
  ];

  readonly hasAnyCharType = computed(() => this.charTypes.some(type => this.options()[type.key]));

  setLength(event: Event): void {
    const length = Number((event.target as HTMLInputElement).value);
    this.options.update(o => ({...o, length}));
  }

  setCharType(key: CharType, event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    this.options.update(o => ({...o, [key]: checked}));
  }

  generate(): void {
    this.passwordState.set(this.passGeneratorService.generate(this.options()));
  }
}
