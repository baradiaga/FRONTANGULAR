import { Injectable } from '@angular/core';

export type UserRole =
  | 'ADMIN'
  | 'ETUDIANT'
  | 'ENSEIGNANT'
  | 'TUTEUR'
  | 'TECHNOPEDAGOGUE'
  | 'RESPONSABLE_FORMATION';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private isLoggedIn = false;
  private currentRole: UserRole | null = null;

  // Exemple simple de users en dur, à remplacer par un backend plus tard
  private users = [
    {
      email: 'admin@example.com',
      password: 'admin',
      role: 'ADMIN' as UserRole,
    },
    {
      email: 'etudiant@example.com',
      password: 'etudiant',
      role: 'ETUDIANT' as UserRole,
    },
    {
      email: 'enseignant@example.com',
      password: 'enseignant',
      role: 'ENSEIGNANT' as UserRole,
    },
    {
      email: 'tuteur@example.com',
      password: 'tuteur',
      role: 'TUTEUR' as UserRole,
    },
    {
      email: 'technopedagogue@example.com',
      password: 'techno',
      role: 'TECHNOPEDAGOGUE' as UserRole,
    },
    {
      email: 'responsable@example.com',
      password: 'responsable',
      role: 'RESPONSABLE_FORMATION' as UserRole,
    },
  ];

  private permissions: Record<UserRole, string[]> = {
    ADMIN: [
      'Paramétrage',
      'Créer utilisateur',
      'Modifier utilisateur',
      'Supprimer utilisateur',
      'Lister utilisateurs',
      'Créer fonctionnalité',
      'Attribuer une fonctionnalité',
    ],
    ETUDIANT: [
      'Paramétrage',
      'Matières',
      'Test de connaissance',
      'Résultats',
      'Parcours recommandé',
      'Parcours choisi',
      'Parcours mixte',
      'Ressources pédagogiques',
      'Séquences',
      'Activités',
      'Évaluations',
      'gestion-des-inscriptions'
    ],
    ENSEIGNANT: [
      'Paramétrage',
      'Inscriptions aux cours',
      'Matières assignées',
      'gestion-des-inscriptions',
    ],
    TUTEUR: ['Paramétrage', 'Étudiants suivis', 'Activités'],
    TECHNOPEDAGOGUE: [
      'Paramétrage',
      'Unités d’enseignement',
      'Matières',
      'Échelles de connaissances',
    ],
    RESPONSABLE_FORMATION: [
      'Paramétrage',
      'Gestion des formations',
      'Unités d’enseignement',
      'Matières',
      'Équivalences',
    ],
  };

  login(email: string, password: string): boolean {
    const user = this.users.find(
      (u) => u.email === email && u.password === password
    );
    if (user) {
      this.isLoggedIn = true;
      this.currentRole = user.role;
      localStorage.setItem('role', user.role);
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('email', user.email);
      return true;
    }
    return false;
  }

  isAuthenticated(): boolean {
    return this.isLoggedIn || localStorage.getItem('isLoggedIn') === 'true';
  }

  getUserRole(): UserRole | null {
    if (this.currentRole) {
      return this.currentRole;
    }
    const role = localStorage.getItem('role') as UserRole | null;
    if (role) {
      this.currentRole = role;
      return role;
    }
    return null;
  }

  getUserPermissions(): string[] {
    const role = this.getUserRole();
    if (role && this.permissions[role]) {
      return this.permissions[role];
    }
    return [];
  }

  logout(): void {
    this.isLoggedIn = false;
    this.currentRole = null;
    localStorage.clear();
  }
}
