// src/app/admin/admin-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import {GestionRolesComponent} from  './pages/gestion-roles/gestion-roles.component';
import {PermissionsComponent} from  './pages/permissions/permissions.component';
import {GestionutilisateurComponent} from  './pages/gestionutilisateur/gestionutilisateur.component';
import { FonctionnalitesComponent } from './pages/fonctionnalites/fonctionnalites.component';
import { FeatureAssignmentComponent } from './pages/feature-assignment/feature-assignment.component';
import { GestionParcoursComponent } from './pages/gestion-parcours/gestion-parcours.component';
import { EchelleConnaissanceComponent } from './pages/echelle-connaissance/echelle-connaissance.component';
import { CategorieComponent } from './pages/categorie/categorie.component';
import { GestionUnitesComponent } from './pages/gestion-unites/gestion-unites.component';
import { GestionElementConstitutifComponent } from './pages/gestion-element-constitutif/gestion-element-constitutif.component';
import { GestionChapitreComponent } from './pages/gestion-chapitre/gestion-chapitre.component';
import {ParametrageChapitreComponent} from './pages/parametrage-chapitre/parametrage-chapitre.component';
import { ListeMatieresComponent } from './pages/liste-matieres/liste-matieres.component';
import { GestionDesInscriptionComponent } from './pages/gestiondesinscription/gestiondesinscription.component';
import { GestionQuestionnaireComponent } from '../features/enseignant/components/gestion-questionnaire/gestion-questionnaire.component';

const routes: Routes = [
  { path: '', redirectTo: 'utilisateurs', pathMatch: 'full' },

  
  { path: 'parcours', component: GestionParcoursComponent },

   { path: 'roles', component: GestionRolesComponent },
   { path: 'permission', component: PermissionsComponent },
   {path: 'utilisateur', component: GestionutilisateurComponent },
   {path: 'fonctionnalites', component: FonctionnalitesComponent },
   {path: 'echelle-connaissance',component: EchelleConnaissanceComponent},
   {path: 'attribution-fonctionnalite',component: FeatureAssignmentComponent},
   {path: 'categorie', component: CategorieComponent},
   {path: 'gestion-unites', component: GestionUnitesComponent},
   {path: 'gestion-element-constitutif', component: GestionElementConstitutifComponent},
   {path: 'chapitres', component: GestionChapitreComponent},
   {path: 'parametrage-chapitre', component: ParametrageChapitreComponent},
    { path: 'matieres', component: ListeMatieresComponent },
    {path: 'gestion-des-inscriptions', component: GestionDesInscriptionComponent},
    { path: 'gestion-questionnaire', component: GestionQuestionnaireComponent },



 

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
