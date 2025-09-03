import { Component } from '@angular/core';
import { ThemeService } from '../../../core/services/theme.service';
@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  constructor(private themeService: ThemeService) {}

  setTheme(mode: 'light' | 'dark' | 'auto'): void {
    this.themeService.setThemeMode(mode);
  }
}
