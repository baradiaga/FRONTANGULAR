// Configuration complète du sidebar pour tous les rôles
export interface MenuItem {
  id: number;
  label: string;
  featureKey: string;
  icon?: string;
  children?: SubMenuItem[];
  defaultRoles?: UserRole[]; // Rôles qui ont accès par défaut
}

export interface SubMenuItem {
  label: string;
  route: string;
  featureKey: string;
  queryParams?: any;
}

export type UserRole = 'ADMIN' | 'ETUDIANT' | 'TUTEUR' | 'ENSEIGNANT' | 'RESPONSABLE_FORMATION' | 'TECHNOPEDAGOGUE';

export const COMPLETE_SIDEBAR_CONFIG: MenuItem[] = [
  {
    id: 1,
    label: 'Paramétrage',
    featureKey: 'parametrage',
    icon: 'settings',
    defaultRoles: ['ADMIN', 'ETUDIANT', 'TUTEUR', 'ENSEIGNANT', 'RESPONSABLE_FORMATION', 'TECHNOPEDAGOGUE'],
    children: [
      { label: 'Profil utilisateur', route: '/Profilutilisateur', featureKey: 'profil_utilisateur' },
      { label: 'Modifier mot de passe', route: '/Modificationmotdepass', featureKey: 'modifier_mot_passe' },
      { label: 'Modifier profil', route: '/Modificationprofil', featureKey: 'modifier_profil' }
    ]
  },
  {
    id: 2,
    label: 'Gestion des utilisateurs',
    featureKey: 'gestion_utilisateurs',
    icon: 'users',
    defaultRoles: ['ADMIN'],
    children: [
      { label: 'Gestion Des rôles', route: '/admin/roles', featureKey: 'gestion_roles' },
      { label: 'Permissions', route: '/admin/permission', featureKey: 'gestion_permissions' },
      { label: 'Gestion utilisateur', route: '/admin/utilisateur', featureKey: 'gestion_utilisateur' }
    ]
  },
  {
    id: 3,
    label: 'Gestion des fonctionnalités',
    featureKey: 'gestion_fonctionnalites',
    icon: 'settings',
    defaultRoles: ['ADMIN'],
    children: [
      { label: 'Ajouter fonctionnalité', route: '/admin/fonctionnalites', featureKey: 'ajouter_fonctionnalite' },
      { label: 'Attribuer une fonctionnalité', route: '/admin/attribution-fonctionnalite', featureKey: 'attribuer_fonctionnalite' },
      { label: 'Liste des fonctionnalités', route: '/admin/liste-fonctionnalites', featureKey: 'liste_fonctionnalites' },
      { label: 'Gestion des Permissions', route: '/admin/permission-management', featureKey: 'gestion_permissions_admin' }
    ]
  },
  {
    id: 4,
    label: 'Gestion des formations',
    featureKey: 'gestion_formations',
    icon: 'book',
    defaultRoles: ['ADMIN', 'RESPONSABLE_FORMATION'],
    children: [
      { label: 'Créer formation', route: '/admin/creer-formation', featureKey: 'creer_formation' },
      { label: 'Liste des formations', route: '/admin/liste-formations', featureKey: 'liste_formations' },
      { label: 'Gérer inscriptions', route: '/admin/gerer-inscriptions', featureKey: 'gerer_inscriptions' }
    ]
  },
  {
    id: 5,
    label: 'Gestion des maquettes',
    featureKey: 'gestion_maquettes',
    icon: 'layout',
    defaultRoles: ['ADMIN', 'RESPONSABLE_FORMATION'],
    children: [
      { label: 'Unité d\'enseignement', route: '/admin/gestion-unites', featureKey: 'gestion_unites' },
      { label: 'Éléments constitutifs', route: '/admin/gestion-element-constitutif', featureKey: 'gestion_elements' },
      { label: 'Paramétrage des chapitres', route: '/admin/parametrage-chapitre', featureKey: 'parametrage_chapitres' },
      { label: 'Structure des matières', route: '/admin/matieres', featureKey: 'structure_matieres' },
      { label: 'Syllabus', route: '/admin/chapitres', featureKey: 'syllabus' }
    ]
  },
  {
    id: 6,
    label: 'Gestion des inscriptions aux classes',
    featureKey: 'gestion_inscriptions_classes',
    icon: 'user-plus',
    defaultRoles: ['ADMIN', 'RESPONSABLE_FORMATION'],
    children: [
      { label: 'Inscriptions aux classes', route: '/admin/gestion-des-inscriptions', featureKey: 'inscriptions_classes' },
      { label: 'Validation inscriptions', route: '/admin/validation-inscriptions', featureKey: 'validation_inscriptions' }
    ]
  },
  {
    id: 7,
    label: 'Gestion des équivalences',
    featureKey: 'gestion_equivalences',
    icon: 'equal',
    defaultRoles: ['ADMIN', 'RESPONSABLE_FORMATION'],
    children: [
      { label: 'Créer équivalence', route: '/admin/creer-equivalence', featureKey: 'creer_equivalence' },
      { label: 'Liste équivalences', route: '/admin/liste-equivalences', featureKey: 'liste_equivalences' },
      { label: 'Liste ', route: '/admin/liste-equivalences', featureKey: 'liste_equivalences' }
    ]
  },
  {
    id: 8,
    label: 'Gestion des parcours (Admin)',
    featureKey: 'gestion_parcours_admin',
    icon: 'route',
    defaultRoles: ['ADMIN'],
    children: [
 
      { label: 'Parcours recommandés', route: '/admin/parcours', featureKey: 'parcours_recommandes_admin', queryParams: { type: 'RECOMMANDE' } },
      { label: 'Parcours choisis', route: '/admin/parcours', featureKey: 'parcours_choisis_admin', queryParams: { type: 'CHOISI' } },
      { label: 'Parcours mixtes', route: '/admin/parcours', featureKey: 'parcours_mixtes_admin', queryParams: { type: 'MIXTE' } }
    ]
  },
  {
    id: 18, // Nouvelle ID pour éviter les conflits
    label: 'Mes parcours (Étudiant)',
    featureKey: 'mes_parcours_etudiant',
    icon: 'route',
    defaultRoles: ['ETUDIANT'],
   children: [
  { label: 'Parcours recommandés', route: 'parcours', featureKey: 'parcours_recommandes_etudiant', queryParams: { type: 'RECOMMANDE' } },
  { label: 'Parcours choisis', route: 'parcours', featureKey: 'parcours_choisis_etudiant', queryParams: { type: 'CHOISI' } },
  { label: 'Parcours mixtes', route: 'parcours', featureKey: 'parcours_mixtes_etudiant', queryParams: { type: 'MIXTE' } }
]

  },
  {
    id: 9,
    label: 'Gestion des ressources pédagogiques',
    featureKey: 'gestion_ressources_pedagogiques',
    icon: 'folder',
    defaultRoles: ['ADMIN', 'ENSEIGNANT', 'TECHNOPEDAGOGUE'],
    children: [
      { label: 'Créer ressource', route: '/admin/creer-ressource', featureKey: 'creer_ressource' },
      { label: 'Mes ressources', route: '/admin/mes-ressources', featureKey: 'mes_ressources' },
      { label: 'Bibliothèque', route: '/admin/bibliotheque', featureKey: 'bibliotheque' }
    ]
  },
  {
    id: 10,
    label: 'Gestion des échelles de connaissances',
    featureKey: 'gestion_echelles_connaissances',
    icon: 'bar-chart',
    defaultRoles: ['ADMIN', 'ENSEIGNANT'],
    children: [
      { label: 'Échelles de connaissances', route: '/admin/echelle-connaissance', featureKey: 'echelles_connaissances' },
      { label: 'Évaluation compétences', route: '/admin/evaluation-competences', featureKey: 'evaluation_competences' }
    ]
  },
  {
    id: 11,
    label: 'Gestion des catégories',
    featureKey: 'gestion_categories',
    icon: 'tag',
    defaultRoles: ['ADMIN'],
    children: [
      { label: 'Catégories', route: '/admin/categorie', featureKey: 'categories' },
      { label: 'Sous-catégories', route: '/admin/sous-categories', featureKey: 'sous_categories' }
    ]
  },
  
  {
    id: 13,
    label: 'Gestion des questionnaires',
    featureKey: 'gestion_questionnaires',
    icon: 'help-circle',
    defaultRoles: ['ADMIN', 'ENSEIGNANT', 'TECHNOPEDAGOGUE'],
    children: [
      { label: 'Liste des questionnaires', route: '/admin/gestion-questionnaire', featureKey: 'creer_questionnaire' },
      { label: 'Créer questionnaire', route: '/admin/creer-questionnaire', featureKey: 'liste_questionnaire' },
      { label: 'Banque de questions', route: '/admin/banque-questions', featureKey: 'banque_questions' }
    ]
  },
  {
    id: 14,
    label: '  ressources externes',
    featureKey: 'gestion_categories',
    icon: 'tag',
    defaultRoles: ['ADMIN'],
    children: [
      { label: 'ressources externes ', route: '/admin/categorie', featureKey: 'categories' },
      { label: 'Banque de resource', route: '/admin/sous-categories', featureKey: 'sous_categories' }
    ]
  },
  {
    id: 14,
    label: 'Gestion des remédiation',
    featureKey: 'gestion_remediation',
    icon: 'refresh-cw',
    defaultRoles: ['ETUDIANT', 'TUTEUR', 'ENSEIGNANT'],
    children: [
      { label: 'Matières', route: '/matieres', featureKey: 'matieres' },
      { label: 'Test de connaissance', route: 'testdeconnaissance', featureKey: 'test_connaissance' },
      { label: 'Résultats', route: 'resultats', featureKey: 'resultats' }
    ]
  },
  {
    id: 15,
    label: 'Apprentissage asynchrone',
    featureKey: 'apprentissage_asynchrone',
    icon: 'play-circle',
    defaultRoles: ['ETUDIANT', 'ENSEIGNANT', 'TECHNOPEDAGOGUE'],
    children: [
      { label: 'Séquences', route: '/sequence', featureKey: 'sequences' },
      { label: 'Activités', route: '/activites', featureKey: 'activites' },
      { label: 'Évaluations', route: '/evaluation', featureKey: 'evaluations' }
    ]
  },
  {
    id: 16,
    label: 'Tutorat',
    featureKey: 'tutorat',
    icon: 'user-check',
    defaultRoles: ['TUTEUR'],
    children: [
      { label: 'Mes étudiants', route: '/tuteur/mes-etudiants', featureKey: 'mes_etudiants' },
      { label: 'Suivi progression', route: '/tuteur/suivi-progression', featureKey: 'suivi_progression' },
      { label: 'Planifier séances', route: '/tuteur/planifier-seances', featureKey: 'planifier_seances' }
    ]
  },
  {
    id: 17,
    label: 'Enseignement',
    featureKey: 'enseignement',
    icon: 'graduation-cap',
    defaultRoles: ['ENSEIGNANT'],
    children: [
      { label: 'Mes cours', route: '/enseignant/mes-cours', featureKey: 'mes_cours' },
      { label: 'Créer contenu', route: '/enseignant/creer-contenu', featureKey: 'creer_contenu' },
      { label: 'Évaluer étudiants', route: '/enseignant/evaluer-etudiants', featureKey: 'evaluer_etudiants' }
    ]
  },
  {
    id: 18,
    label: 'Innovation pédagogique',
    featureKey: 'innovation_pedagogique',
    icon: 'lightbulb',
    defaultRoles: ['TECHNOPEDAGOGUE'],
    children: [
      { label: 'Outils numériques', route: '/technopedagogue/outils-numeriques', featureKey: 'outils_numeriques' },
      { label: 'Méthodes innovantes', route: '/technopedagogue/methodes-innovantes', featureKey: 'methodes_innovantes' },
      { label: 'Formation enseignants', route: '/technopedagogue/formation-enseignants', featureKey: 'formation_enseignants' }
    ]
  }
];

// Configuration des permissions par défaut pour chaque rôle
export const DEFAULT_ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  ADMIN: [
    'parametrage', 'profil_utilisateur', 'modifier_mot_passe', 'modifier_profil',
    'gestion_utilisateurs', 'gestion_roles', 'gestion_permissions', 'gestion_utilisateur',
    'gestion_fonctionnalites', 'ajouter_fonctionnalite', 'attribuer_fonctionnalite', 'liste_fonctionnalites', 'gestion_permissions_admin',
    'gestion_formations', 'creer_formation', 'liste_formations', 'gerer_inscriptions',
    'gestion_maquettes', 'gestion_unites', 'gestion_elements', 'parametrage_chapitres', 'structure_matieres', 'syllabus',
    'gestion_inscriptions_classes', 'inscriptions_classes', 'validation_inscriptions',
    'gestion_equivalences', 'creer_equivalence', 'liste_equivalences',
    'gestion_parcours_admin', 'creer_parcours', 'gerer_parcours', 'parcours_recommandes_admin', 'parcours_choisis_admin', 'parcours_mixtes_admin',
    'gestion_ressources_pedagogiques', 'creer_ressource', 'mes_ressources', 'bibliotheque',
    'gestion_echelles_connaissances', 'echelles_connaissances', 'evaluation_competences',
    'gestion_categories', 'categories', 'sous_categories',
    'gestion_questionnaires', 'liste_questionnaires', 'creer_questionnaire', 'banque_questions'
  ],
  ETUDIANT: [
    'parametrage', 'profil_utilisateur', 'modifier_mot_passe', 'modifier_profil',
    'gestion_remediation', 'matieres', 'test_connaissance', 'resultats',
    'mes_parcours_etudiant', 'parcours_recommandes_etudiant', 'parcours_choisis_etudiant', 'parcours_mixtes_etudiant',
    'apprentissage_asynchrone', 'sequences', 'activites', 'evaluations',
  ],
  TUTEUR: [
    'parametrage', 'profil_utilisateur', 'modifier_mot_passe', 'modifier_profil',
    'tutorat', 'mes_etudiants', 'suivi_progression', 'planifier_seances',
    'gestion_remediation', 'matieres', 'test_connaissance', 'resultats',
    'mes_parcours_etudiant', 'parcours_recommandes_etudiant', 'parcours_choisis_etudiant', 'parcours_mixtes_etudiant' // Tuteur peut voir les parcours de ses étudiants
  ],
  ENSEIGNANT: [
    'parametrage', 'profil_utilisateur', 'modifier_mot_passe', 'modifier_profil',
    'enseignement', 'mes_cours', 'creer_contenu', 'evaluer_etudiants',
    'gestion_ressources_pedagogiques', 'creer_ressource', 'mes_ressources', 'bibliotheque',
    'gestion_echelles_connaissances', 'echelles_connaissances', 'evaluation_competences',
    'gestion_questionnaires', 'liste_questionnaires', 'creer_questionnaire', 'banque_questions',
    'gestion_remediation', 'matieres', 'test_connaissance', 'resultats',
    'mes_parcours_etudiant', 'parcours_recommandes_etudiant', 'parcours_choisis_etudiant', 'parcours_mixtes_etudiant', // Enseignant peut voir les parcours
    'apprentissage_asynchrone', 'sequences', 'activites', 'evaluations'
  ],
  RESPONSABLE_FORMATION: [
    'parametrage', 'profil_utilisateur', 'modifier_mot_passe', 'modifier_profil',
    'gestion_formations', 'creer_formation', 'liste_formations', 'gerer_inscriptions',
    'gestion_maquettes', 'gestion_unites', 'gestion_elements', 'parametrage_chapitres', 'structure_matieres', 'syllabus',
    'gestion_inscriptions_classes', 'inscriptions_classes', 'validation_inscriptions',
    'gestion_equivalences', 'creer_equivalence', 'liste_equivalences',
    'gestion_parcours_admin', 'creer_parcours', 'gerer_parcours', 'parcours_recommandes_admin', 'parcours_choisis_admin', 'parcours_mixtes_admin' // Responsable formation a aussi la gestion complète
  ],
  TECHNOPEDAGOGUE: [
    'parametrage', 'profil_utilisateur', 'modifier_mot_passe', 'modifier_profil',
    'innovation_pedagogique', 'outils_numeriques', 'methodes_innovantes', 'formation_enseignants',
    'gestion_ressources_pedagogiques', 'creer_ressource', 'mes_ressources', 'bibliotheque',
    'gestion_questionnaires', 'liste_questionnaires', 'creer_questionnaire', 'banque_questions',
    'apprentissage_asynchrone', 'sequences', 'activites', 'evaluations'
  ]
};

