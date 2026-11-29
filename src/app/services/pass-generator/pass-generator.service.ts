import {Injectable} from '@angular/core';
import {PassProperties} from './passProperties';

const CHARSETS = {
  lower: 'abcdefghijklmnopqrstuvwxyz',
  upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  digits: '0123456789',
  special: '()~!@#$%^&*-+=|{}[]:;<>,.?/',
};

@Injectable({
  providedIn: 'root'
})
export class PassGeneratorService {

  /** Secure random integer in [0, max), without modulo bias. */
  private static randomInt(max: number): number {
    const limit = Math.floor(0x100000000 / max) * max;
    const buf = new Uint32Array(1);
    do {
      crypto.getRandomValues(buf);
    } while (buf[0] >= limit);
    return buf[0] % max;
  }

  private static pick(chars: string): string {
    return chars[PassGeneratorService.randomInt(chars.length)];
  }

  /** Fisher–Yates shuffle using secure random. */
  private static shuffle<T>(items: T[]): T[] {
    for (let i = items.length - 1; i > 0; i--) {
      const j = PassGeneratorService.randomInt(i + 1);
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  }

  private static selectedSets(props: PassProperties): string[] {
    return [
      props.hasLowerCase ? CHARSETS.lower : '',
      props.hasUpperCase ? CHARSETS.upper : '',
      props.hasNumbers ? CHARSETS.digits : '',
      props.hasSpecialCharacters ? CHARSETS.special : '',
    ].filter(set => set.length > 0);
  }

  generate(props: PassProperties): string[] {
    const sets = PassGeneratorService.selectedSets(props);
    if (sets.length === 0 || props.length < 1) {
      return [];
    }
    return Array.from({length: props.quantity}, () => this.generatePassword(sets, props.length));
  }

  /** One char from each selected set (as far as the length allows), the rest from all of them. */
  private generatePassword(sets: string[], length: number): string {
    const all = sets.join('');
    const required = PassGeneratorService.shuffle(sets.map(PassGeneratorService.pick)).slice(0, length);
    const rest = Array.from({length: length - required.length}, () => PassGeneratorService.pick(all));
    return PassGeneratorService.shuffle([...required, ...rest]).join('');
  }
}
