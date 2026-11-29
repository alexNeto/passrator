import {ComponentFixture, TestBed} from '@angular/core/testing';
import {PassViewComponent} from './pass-view.component';

describe('PassViewComponent', () => {
  let fixture: ComponentFixture<PassViewComponent>;
  let el: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PassViewComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PassViewComponent);
    el = fixture.nativeElement;
    await fixture.whenStable();
  });

  const generateButton = () => el.querySelector<HTMLButtonElement>('button.btn')!;
  const switches = () => Array.from(el.querySelectorAll<HTMLInputElement>('.switch input'));

  it('shows no passwords before generating', () => {
    expect(el.querySelectorAll('.pass-text').length).toBe(0);
  });

  it('shows 10 passwords of the default length after Generate', async () => {
    generateButton().click();
    await fixture.whenStable();
    const passwords = Array.from(el.querySelectorAll('.pass-text')).map(p => p.textContent!.trim());
    expect(passwords.length).toBe(10);
    passwords.forEach(p => expect(p.length).toBe(8));
  });

  it('disables Generate when no character type is selected', async () => {
    switches().filter(s => s.checked).forEach(s => {
      s.checked = false;
      s.dispatchEvent(new Event('change'));
    });
    await fixture.whenStable();
    expect(generateButton().disabled).toBe(true);
    expect(generateButton().textContent).toContain('Select at least one character type');
  });
});
