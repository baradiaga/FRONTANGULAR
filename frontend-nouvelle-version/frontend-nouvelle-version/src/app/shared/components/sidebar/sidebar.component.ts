import { Component, OnInit, OnDestroy } from '@angular/core';
import { AuthService, UserRole } from '../../../core/services/auth.service';
import { COMPLETE_SIDEBAR_CONFIG, MenuItem } from './sidebar.config';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit, OnDestroy {
  role: UserRole | null = null;
  activeMenu: number | null = null;
  filteredSidebarItems: MenuItem[] = [];
  private permissionsSubscription?: Subscription;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    // Charger le rôle et les permissions initiales
    this.role = this.authService.getUserRole();
    this.filterSidebarItems();

    // S'abonner aux changements de permissions (utile quand l'admin modifie les permissions)
    this.permissionsSubscription = this.authService.getPermissions$().subscribe(() => {
      this.filterSidebarItems();
    });
  }

  ngOnDestroy(): void {
    if (this.permissionsSubscription) {
      this.permissionsSubscription.unsubscribe();
    }
  }

  toggleSubMenu(menuId: number): void {
    this.activeMenu = this.activeMenu === menuId ? null : menuId;
  }

  private filterSidebarItems(): void {
    const userPermissions = this.authService.getUserPermissions();
    
    this.filteredSidebarItems = COMPLETE_SIDEBAR_CONFIG.filter(item => {
      // Un élément de menu est visible si :
      // 1. L'utilisateur a la permission pour la fonctionnalité principale
      // 2. OU l'utilisateur a au moins une permission pour un sous-élément
      
      const hasMainPermission = userPermissions.includes(item.featureKey);
      
      const hasChildPermission = item.children ? 
        item.children.some(child => userPermissions.includes(child.featureKey)) : 
        false;
      
      return hasMainPermission || hasChildPermission;
    }).map(item => {
      // Filtrer les sous-éléments selon les permissions
      if (item.children) {
        const filteredChildren = item.children.filter(child => 
          userPermissions.includes(child.featureKey)
        );
        
        return {
          ...item,
          children: filteredChildren
        };
      }
      
      return item;
    });
  }

  // Méthode pour vérifier si un élément de menu doit être affiché
  hasPermission(featureKey: string): boolean {
    return this.authService.hasPermission(featureKey);
  }

  // Méthode pour vérifier si l'utilisateur a des permissions personnalisées
  hasCustomPermissions(): boolean {
    return this.authService.hasCustomPermissions();
  }

  // Méthode pour obtenir le nombre total d'éléments de menu disponibles
  getTotalMenuItems(): number {
    return this.filteredSidebarItems.length;
  }

  // Méthode pour obtenir le nombre total de sous-éléments disponibles
  getTotalSubMenuItems(): number {
    return this.filteredSidebarItems.reduce((total, item) => {
      return total + (item.children ? item.children.length : 0);
    }, 0);
  }

  // Méthode utilitaire pour le debug (à supprimer en production)
  debugPermissions(): void {
    console.log('Rôle actuel:', this.role);
    console.log('Permissions:', this.authService.getUserPermissions());
    console.log('Éléments de menu filtrés:', this.filteredSidebarItems);
    console.log('Permissions personnalisées:', this.hasCustomPermissions());
  }
}

