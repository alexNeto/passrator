import {Component, input, signal} from '@angular/core';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {faClipboard, faSquareCheck} from '@fortawesome/free-regular-svg-icons';

@Component({
  selector: 'app-pass-item',
  imports: [FaIconComponent],
  templateUrl: './pass-item.component.html'
})
export class PassItemComponent {

  readonly pass = input.required<string>();

  protected readonly faClipboard = faClipboard;
  protected readonly faCheck = faSquareCheck;

  readonly copied = signal(false);

  copyToClipboard(): void {
    navigator.clipboard.writeText(this.pass()).then(() => {
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 1000);
    }, () => this.copied.set(false));
  }
}
