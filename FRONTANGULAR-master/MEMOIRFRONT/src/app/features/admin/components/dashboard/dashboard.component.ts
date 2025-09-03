import { Component, OnInit } from '@angular/core';
import { AuthService, UserRole } from '../../../../core/services/auth.service';

interface DashboardItem {
  title: string;
  description: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  role: UserRole | null = null;
  cards: DashboardItem[] = [];

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.role = this.authService.getUserRole();
    this.cards = this.getCardsByRole(this.role);
  }
 goTo(path: string): void {
  window.location.href = path;
}

  getCardsByRole(role: UserRole | null): DashboardItem[] {
    if (!role) return [];

    const allCards: { [key in UserRole]: DashboardItem[] } = {
      ADMIN: [
        { title: 'Utilisateurs', description: 'Gérer les utilisateurs', icon: '👤', route: '/admin/utilisateur' },
        { title: 'Rôles', description: 'Gérer les rôles', icon: '🛡️', route: '/admin/roles' },
        { title: 'Permissions', description: 'Définir les accès', icon: '🔐', route: '/admin/permission' },
         { title: 'fonctionnalite', description: 'Gérer les rôles', icon: '🛡️', route: '/admin/fonctionnalites' },
          { title: 'gestion des parcours', description: 'Gérer les rôles', icon: '🛡️', route: '/admin/parcours' },
      ],
      ETUDIANT: [
        { title: 'Matières', description: 'Reprendre vos cours', icon: '📘', route: '/matieres' },
        { title: 'Parcours recommandé', description: 'Voir vos parcours', icon: '🧭', route: '/Parcourrecommende' },
        { title: 'Évaluations', description: 'Vos tests & résultats', icon: '📊', route: '/tests' }
      ],
      ENSEIGNANT: [
        { title: 'Séquences', description: 'Créer & gérer les séquences', icon: '📺', route: '/sequence' },
        { title: 'Activités', description: 'Concevoir des activités', icon: '📝', route: '/activites' }
      ],
      TUTEUR: [
        { title: 'Suivi étudiants', description: 'Accompagner les étudiants', icon: '👥', route: '/suivi' }
      ],
      TECHNOPEDAGOGUE: [
        { title: 'Ressources pédagogiques', description: 'Publier & gérer les contenus', icon: '📚', route: '/ressources' }
      ],
      RESPONSABLE_FORMATION: [
        { title: 'Reporting', description: 'Suivi des performances', icon: '📈', route: '/reporting' }
      ]
    };

    return allCards[role] || [];
  }
}
