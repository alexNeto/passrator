import {Component} from '@angular/core';
import {PassProperties} from '../../services/pass-generator/passProperties';
import {PassGeneratorService} from '../../services/pass-generator/pass-generator.service';
import {PasswordStateService} from '../../services/pass-generator/password-state.service';


@Component({
  selector: 'app-options',
  templateUrl: './options.component.html',
})
export class OptionsComponent {

  passProperties: PassProperties = {
    quantity: 10,
    length: 8,
    hasLowerCase: true,
    hasUpperCase: false,
    hasNumbers: true,
    hasSpecialCharacters: false
  };

  constructor(private passGeneratorService: PassGeneratorService, private passwordState: PasswordStateService) {
  }

  get hasAnyCharType(): boolean {
    const p = this.passProperties;
    return p.hasLowerCase || p.hasUpperCase || p.hasNumbers || p.hasSpecialCharacters;
  }

  passSize(passLength: string): void {
    this.passProperties.length = Number(passLength);
  }

  passChar(hasLower: boolean, hasNumber: boolean, hasUpper: boolean, hasSpecial: boolean): void {
    this.passProperties.hasLowerCase = hasLower;
    this.passProperties.hasUpperCase = hasUpper;
    this.passProperties.hasNumbers = hasNumber;
    this.passProperties.hasSpecialCharacters = hasSpecial;
  }

  generate() {
    this.passwordState.set(this.passGeneratorService.generate(this.passProperties));
  }
}
