import { Injectable } from '@angular/core';

const STORAGE_KEY = 'app:theme:dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  constructor() {
    const saved = localStorage.getItem(STORAGE_KEY);
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const dark = saved ? JSON.parse(saved) : prefersDark;
    this.setDarkMode(dark);
  }

  toggle() {
    const isDark = document.body.classList.toggle('dark');
    localStorage.setItem(STORAGE_KEY, JSON.stringify(isDark));
  }

  setDarkMode(value: boolean) {
    document.body.classList.toggle('dark', value);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  }

  isDarkMode(): boolean {
    return document.body.classList.contains('dark');
  }
}
