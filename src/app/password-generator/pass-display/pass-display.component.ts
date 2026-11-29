import {Component} from '@angular/core';
import {PasswordStateService} from '../../services/pass-generator/password-state.service';

@Component({
  selector: 'app-pass-display',
  templateUrl: './pass-display.component.html'
})
export class PassDisplayComponent {

  passGeneratorState$ = this.passwordState.passwords$;

  constructor(private passwordState: PasswordStateService) {
  }
}
