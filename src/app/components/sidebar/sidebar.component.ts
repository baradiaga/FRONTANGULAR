// sidebar.component.ts
import { Component, OnInit } from '@angular/core';
import { AuthService, UserRole } from '../../services/auth.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {
  role: UserRole | null = null;
  activeMenu: number | null = null;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
  setTimeout(() => {
    this.role = this.authService.getUserRole();
  });
}

  toggleSubMenu(menuId: number): void {
    this.activeMenu = this.activeMenu === menuId ? null : menuId;
  }
}
