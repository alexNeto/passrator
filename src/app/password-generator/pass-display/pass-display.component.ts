import {Component, inject} from '@angular/core';
import {PasswordStateService} from '../../services/pass-generator/password-state.service';
import {PassItemComponent} from '../pass-item/pass-item.component';

@Component({
  selector: 'app-pass-display',
  imports: [PassItemComponent],
  templateUrl: './pass-display.component.html'
})
export class PassDisplayComponent {
  readonly passwords = inject(PasswordStateService).passwords;
}
