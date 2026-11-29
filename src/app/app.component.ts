import {Component} from '@angular/core';
import {faGithub} from '@fortawesome/free-brands-svg-icons';
import {faArrowLeft, faMoon, faSun} from '@fortawesome/free-solid-svg-icons';
import {Router} from '@angular/router';

const THEME_KEY = 'theme';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
})
export class AppComponent {
  faGithub = faGithub;
  faArrowLeft = faArrowLeft;
  faMoon = faMoon;
  faSun = faSun;
  title = 'Passrator';
  isDark: boolean;

  constructor(private router: Router) {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(THEME_KEY);
    } catch {
    }
    this.isDark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (saved) {
      document.documentElement.dataset.theme = saved;
    }
  }

  toggleTheme(): void {
    this.isDark = !this.isDark;
    const theme = this.isDark ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
    }
  }

  get notHome() {
    return this.router.url !== '/';
  }
}
