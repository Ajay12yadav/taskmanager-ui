import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  title = 'Task Manager';
  subtitle = 'Organize your day, one task at a time';

  isDark = signal(false);

  toggleTheme() {
    this.isDark.update(value => !value);
  }
}
