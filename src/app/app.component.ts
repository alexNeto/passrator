import {Component, inject, signal} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {NavigationEnd, Router, RouterLink, RouterOutlet} from '@angular/router';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {faGithub} from '@fortawesome/free-brands-svg-icons';
import {faArrowLeft, faMoon, faSun} from '@fortawesome/free-solid-svg-icons';
import {filter, map} from 'rxjs';

const THEME_KEY = 'theme';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, FaIconComponent],
  templateUrl: './app.component.html',
})
export class AppComponent {
  protected readonly faGithub = faGithub;
  protected readonly faArrowLeft = faArrowLeft;
  protected readonly faMoon = faMoon;
  protected readonly faSun = faSun;

  readonly title = 'Passrator';

  protected readonly notHome = toSignal(
    inject(Router).events.pipe(
      filter(e => e instanceof NavigationEnd),
      map(e => e.urlAfterRedirects !== '/')
    ),
    {initialValue: false}
  );

  protected readonly isDark = signal(AppComponent.initialIsDark());

  private static initialIsDark(): boolean {
    const saved = AppComponent.readSavedTheme();
    if (saved) {
      document.documentElement.dataset['theme'] = saved;
      return saved === 'dark';
    }
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  }

  private static readSavedTheme(): string | null {
    try {
      return localStorage.getItem(THEME_KEY);
    } catch {
      return null;
    }
  }

  toggleTheme(): void {
    this.isDark.update(dark => !dark);
    const theme = this.isDark() ? 'dark' : 'light';
    document.documentElement.dataset['theme'] = theme;
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Storage unavailable (private mode): theme still applies for this visit
    }
  }
}
