// src/app/components/sidebar/sidebar.config.ts
export interface MenuItem {
  label: string;
  featureKey: string; // Clé de permission
  children?: { label: string; route: string }[];
}

export const SIDEBAR_ITEMS: MenuItem[] = [
  {
    label: 'Paramétrage',
    featureKey: 'parametrage',
    children: [
      { label: 'Profil utilisateur', route: '/Profilutilisateur' },
      { label: 'Modifier mot de passe', route: '/Modificationmotdepass' },
      { label: 'Modifier profil', route: '/Modificationprofil' }
    ]
  },
  {
    label: 'Remédiation',
    featureKey: 'remediation',
    children: [
      { label: 'Matières', route: '/matieres' },
      { label: 'Test de connaissance', route: '/score' },
      { label: 'Résultats', route: '/resultats' }
    ]
  },
  {
    label: 'Recommandation',
    featureKey: 'recommendation',
    children: [
      { label: 'Parcours recommandé', route: '/Parcourrecommende' },
      { label: 'Parcours choisi', route: '/Parcourchoisi' },
      { label: 'Parcours mixte', route: '/Parcourmixte' },
      { label: 'Ressources pédagogiques', route: '/ressources' }
    ]
  },
  {
    label: 'Gestion des utilisateurs',
    featureKey: 'gestion_utilisateurs',
    children: [
      { label: 'Gestion des rôles', route: '/admin/roles' },
      { label: 'Permissions', route: '/admin/permission' },
      { label: 'Gestion utilisateur', route: '/admin/utilisateur' }
    ]
  },
  {
    label: 'Gestion des fonctionnalités',
    featureKey: 'gestion_fonctionnalites',
    children: [
      { label: 'Ajouter fonctionnalité', route: '/admin/fonctionnalites' },
      { label: 'Attribuer une fonctionnalité', route: '/admin/attribution-fonctionnalite' }
    ]
  }
];
