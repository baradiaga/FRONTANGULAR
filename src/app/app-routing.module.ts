// src/app/app-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './features/authentication/components/login/login.component';

import { authGuard } from './auth.guard';
import { MatieresReprendreComponent } from './features/curriculum/components/matieres-reprendre/matieres-reprendre.component';
import { PublicLayoutComponent } from './core/layouts/public-layout/public-layout.component';
import { PrivateLayoutComponent } from './core/layouts/private-layout/private-layout.component';
import { SyllabusComponent } from './features/curriculum/components/syllabus/syllabus.component';
import { TestsListComponent } from './features/student/components/tests-list/tests-list.component';
import { RecommendationComponent } from './features/student/components/recommendation/recommendation.component';
import { DashboardComponent } from './features/admin/components/dashboard/dashboard.component';
import { ProfilutilisateurComponent } from './shared/components/profilutilisateur/profilutilisateur.component';
import { ModificationmotdepassComponent } from './shared/components/modificationmotdepass/modificationmotdepass.component';
import { ModificationprofilComponent } from './shared/components/modificationprofil/modificationprofil.component';
import { ParcourecommendeComponent } from './features/student/components/parcourrecommende/parcourrecommende.component';
import { ParcourchoisComponent } from './features/student/components/parcourchoisi/parcourchoisi.component';
import { roleGuard } from './core/guards/role.guard';
import { SidebarComponent } from './shared/components/sidebar/sidebar.component';
import { EtudiantLayoutComponent } from './core/layouts/etudiant-layout/etudiant-layout.component';
import { GestionQuestionnaireComponent } from './features/enseignant/components/gestion-questionnaire/gestion-questionnaire.component';
import { ChapitreDetailComponent } from './features/student/components/chapitre-detail/chapitre-detail.component';
import { TestdeconnaissanceComponent } from './components/testdeconnaissance/testdeconnaissance.component';
import { ResultatsComponent } from './components/resultats/resultats.component';
import { ParcourmixteComponent } from './features/student/components/parcourmixte/parcourmixte.component';
import { ParcoursComponent } from './features/student/components/parcours/parcours.component';
const routes: Routes = [
  {
    path: '',
    component: PublicLayoutComponent,
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      { path: 'login', component: LoginComponent },
      
    ]
  },
  {
    path: '',
    component: EtudiantLayoutComponent,
    canActivate: [roleGuard],
    data: { roles: ['ETUDIANT'] } 
  },
  {
    path: '',
    component: PrivateLayoutComponent,
    // canActivate: [authGuard], // si tu veux, décommente
    children: [
      {
        path: 'admin',
        loadChildren: () => import('./admin/admin.module').then(m => m.AdminModule)
      },
      {
        path: 'matieres',
        component: MatieresReprendreComponent,
        canActivate: [roleGuard],
        data: { roles: ['ETUDIANT'] }
      },
     {
  path: 'dashboard',
  component: DashboardComponent,
  canActivate: [authGuard],
  data: { roles: ['ADMIN', 'ETUDIANT', 'ENSEIGNANT', 'TUTEUR', 'TECHNOPEDAGOGUE', 'RESPONSABLE_FORMATION'] }
},

      { path: 'matieres/:slug', component: SyllabusComponent },
      { path: 'tests', component: TestsListComponent },
      { path: 'tests/:chapitreId', component: TestsListComponent },
      { path: 'Profilutilisateur', component: ProfilutilisateurComponent },
      { path: 'Modificationmotdepass', component: ModificationmotdepassComponent },
      { path: 'Modificationprofil', component: ModificationprofilComponent },
     
      { path: 'gestion-questionnaire', component: GestionQuestionnaireComponent, canActivate: [roleGuard], data: { roles: ['ENSEIGNANT', 'ADMIN'] } },
      { path: '', redirectTo: 'matieres', pathMatch: 'full' },
      { path: 'recommendation', component: RecommendationComponent },

      {path: 'testdeconnaissance', component: TestdeconnaissanceComponent, canActivate: [roleGuard], data: { roles: ['ETUDIANT'] } },
      {path: 'resultats', component: ResultatsComponent, canActivate: [roleGuard], data: { roles: ['ETUDIANT'] } },
      
       { 
    path: 'parcours', 
    component: ParcoursComponent, 
    canActivate: [roleGuard], 
    data: { roles: ['ETUDIANT'] } 
  },
      { path: 'chapitre/:id', component: ChapitreDetailComponent }

    ]
  }
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
