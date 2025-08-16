import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { DEFAULT_ROLE_PERMISSIONS } from '../../shared/components/sidebar/sidebar.config';

export type UserRole =
  | 'ADMIN'
  | 'ETUDIANT'
  | 'ENSEIGNANT'
  | 'TUTEUR'
  | 'TECHNOPEDAGOGUE'
  | 'RESPONSABLE_FORMATION';

export interface UserPermissionOverride {
  userId: string;
  role: UserRole;
  customPermissions: string[];
  assignedBy: string;
  assignedAt: Date;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private isLoggedIn = false;
  private currentRole: UserRole | null = null;
  private currentUserId: string | null = null;
  private userPermissions: string[] = [];
  private permissionsSubject = new BehaviorSubject<string[]>([]);

  // Exemple simple de users en dur, à remplacer par un backend plus tard
  private users = [
    { id: '1', email: 'admin@example.com', password: 'admin', role: 'ADMIN' as UserRole },
    { id: '2', email: 'etudiant@example.com', password: 'etudiant', role: 'ETUDIANT' as UserRole },
    { id: '3', email: 'enseignant@example.com', password: 'enseignant', role: 'ENSEIGNANT' as UserRole },
    { id: '4', email: 'tuteur@example.com', password: 'tuteur', role: 'TUTEUR' as UserRole },
    { id: '5', email: 'technopedagogue@example.com', password: 'techno', role: 'TECHNOPEDAGOGUE' as UserRole },
    { id: '6', email: 'responsable@example.com', password: 'responsable', role: 'RESPONSABLE_FORMATION' as UserRole },
  ];

  // Stockage des permissions personnalisées assignées par l'admin
  private customPermissions: Map<string, UserPermissionOverride> = new Map();

  constructor(private http: HttpClient) {
    this.loadCustomPermissionsFromStorage();
  }

  login(email: string, password: string): boolean {
    const user = this.users.find(u => u.email === email && u.password === password);
    if (user) {
      this.isLoggedIn = true;
      this.currentRole = user.role;
      this.currentUserId = user.id;
      localStorage.setItem('role', user.role);
      localStorage.setItem('userId', user.id);
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('email', user.email);
      
      // Charger les permissions pour ce rôle
      this.loadUserPermissions(user.id, user.role);
      return true;
    }
    return false;
  }

  private loadUserPermissions(userId: string, role: UserRole): void {
    // Vérifier s'il y a des permissions personnalisées pour cet utilisateur
    const customPerms = this.customPermissions.get(userId);
    
    if (customPerms) {
      // Utiliser les permissions personnalisées
      this.userPermissions = customPerms.customPermissions;
    } else {
      // Utiliser les permissions par défaut du rôle
      this.userPermissions = DEFAULT_ROLE_PERMISSIONS[role] || [];
    }
    
    this.permissionsSubject.next(this.userPermissions);
    
    // Stocker les permissions dans le localStorage pour la persistance
    localStorage.setItem('permissions', JSON.stringify(this.userPermissions));
  }

  private loadCustomPermissionsFromStorage(): void {
    const stored = localStorage.getItem('customPermissions');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        this.customPermissions = new Map(Object.entries(parsed));
      } catch (error) {
        console.error('Erreur lors du chargement des permissions personnalisées:', error);
      }
    }
  }

  private saveCustomPermissionsToStorage(): void {
    const obj = Object.fromEntries(this.customPermissions);
    localStorage.setItem('customPermissions', JSON.stringify(obj));
  }

  // Méthode pour que l'admin assigne des permissions personnalisées à un utilisateur
  assignCustomPermissions(userId: string, permissions: string[], assignedBy: string): void {
    const user = this.users.find(u => u.id === userId);
    if (!user) {
      throw new Error('Utilisateur non trouvé');
    }

    const override: UserPermissionOverride = {
      userId,
      role: user.role,
      customPermissions: permissions,
      assignedBy,
      assignedAt: new Date()
    };

    this.customPermissions.set(userId, override);
    this.saveCustomPermissionsToStorage();

    // Si c'est l'utilisateur actuellement connecté, mettre à jour ses permissions
    if (this.currentUserId === userId) {
      this.userPermissions = permissions;
      this.permissionsSubject.next(this.userPermissions);
      localStorage.setItem('permissions', JSON.stringify(this.userPermissions));
    }
  }

  // Méthode pour supprimer les permissions personnalisées et revenir aux permissions par défaut
  removeCustomPermissions(userId: string): void {
    const user = this.users.find(u => u.id === userId);
    if (!user) {
      throw new Error('Utilisateur non trouvé');
    }

    this.customPermissions.delete(userId);
    this.saveCustomPermissionsToStorage();

    // Si c'est l'utilisateur actuellement connecté, recharger ses permissions par défaut
    if (this.currentUserId === userId) {
      this.loadUserPermissions(userId, user.role);
    }
  }

  // Méthode pour obtenir les permissions personnalisées d'un utilisateur
  getCustomPermissions(userId: string): UserPermissionOverride | null {
    return this.customPermissions.get(userId) || null;
  }

  // Méthode pour obtenir tous les utilisateurs avec leurs permissions
  getAllUsersWithPermissions(): Array<{
    id: string;
    email: string;
    role: UserRole;
    permissions: string[];
    hasCustomPermissions: boolean;
    customPermissionInfo?: UserPermissionOverride;
  }> {
    return this.users.map(user => {
      const customPerms = this.customPermissions.get(user.id);
      return {
        id: user.id,
        email: user.email,
        role: user.role,
        permissions: customPerms ? customPerms.customPermissions : DEFAULT_ROLE_PERMISSIONS[user.role],
        hasCustomPermissions: !!customPerms,
        customPermissionInfo: customPerms
      };
    });
  }

  // Méthode pour charger les permissions depuis le backend (à implémenter plus tard)
  private loadPermissionsFromBackend(userId: string): Observable<string[]> {
    // return this.http.get<string[]>(`/api/users/${userId}/permissions`);
    throw new Error('Not implemented yet - will be replaced by Spring Boot API call');
  }

  isAuthenticated(): boolean {
    return this.isLoggedIn || localStorage.getItem('isLoggedIn') === 'true';
  }

  getCurrentUserId(): string | null {
    if (this.currentUserId) {
      return this.currentUserId;
    }
    return localStorage.getItem('userId');
  }

  getUserRole(): UserRole | null {
    if (this.currentRole) {
      return this.currentRole;
    }
    const role = localStorage.getItem('role') as UserRole | null;
    if (role) {
      this.currentRole = role;
      const userId = this.getCurrentUserId();
      // Charger les permissions si elles ne sont pas déjà chargées
      if (this.userPermissions.length === 0 && userId) {
        const storedPermissions = localStorage.getItem('permissions');
        if (storedPermissions) {
          this.userPermissions = JSON.parse(storedPermissions);
          this.permissionsSubject.next(this.userPermissions);
        } else {
          this.loadUserPermissions(userId, role);
        }
      }
      return role;
    }
    return null;
  }

  getUserPermissions(): string[] {
    if (this.userPermissions.length === 0) {
      const storedPermissions = localStorage.getItem('permissions');
      if (storedPermissions) {
        this.userPermissions = JSON.parse(storedPermissions);
      }
    }
    return this.userPermissions;
  }

  // Observable pour les permissions (utile pour les composants qui doivent réagir aux changements)
  getPermissions$(): Observable<string[]> {
    return this.permissionsSubject.asObservable();
  }

  hasPermission(permission: string): boolean {
    return this.getUserPermissions().includes(permission);
  }

  // Méthode pour vérifier si un utilisateur a des permissions personnalisées
  hasCustomPermissions(): boolean {
    const userId = this.getCurrentUserId();
    return userId ? this.customPermissions.has(userId) : false;
  }

  // Méthode pour obtenir les permissions par défaut d'un rôle
  getDefaultPermissionsForRole(role: UserRole): string[] {
    return DEFAULT_ROLE_PERMISSIONS[role] || [];
  }

  logout(): void {
    this.isLoggedIn = false;
    this.currentRole = null;
    this.currentUserId = null;
    this.userPermissions = [];
    this.permissionsSubject.next([]);
    localStorage.removeItem('role');
    localStorage.removeItem('userId');
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('email');
    localStorage.removeItem('permissions');
  }

  // Méthode pour mettre à jour les permissions (utile quand l'admin modifie les permissions)
  updateUserPermissions(permissions: string[]): void {
    this.userPermissions = permissions;
    this.permissionsSubject.next(permissions);
    localStorage.setItem('permissions', JSON.stringify(permissions));
  }
}

