// src/app/admin/admin.module.ts

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminRoutingModule } from './admin-routing.module';

import { FormsModule } from '@angular/forms';
import { GestionRolesComponent } from './pages/gestion-roles/gestion-roles.component';
import { PermissionsComponent } from './pages/permissions/permissions.component';
import { GestionutilisateurComponent } from './pages/gestionutilisateur/gestionutilisateur.component';
import { AngularEditorModule } from '@kolkov/angular-editor';
import { FonctionnalitesComponent } from './pages/fonctionnalites/fonctionnalites.component';
import { FeatureAssignmentComponent } from './pages/feature-assignment/feature-assignment.component';
import { GestionParcoursComponent } from './pages/gestion-parcours/gestion-parcours.component';
import { EchelleConnaissanceComponent } from './pages/echelle-connaissance/echelle-connaissance.component';
import { CategorieComponent } from './pages/categorie/categorie.component';
import { ReactiveFormsModule } from '@angular/forms';
import { GestionElementConstitutifComponent } from './pages/gestion-element-constitutif/gestion-element-constitutif.component';
import { GestionChapitreComponent } from './pages/gestion-chapitre/gestion-chapitre.component';
import { GestionUnitesComponent } from './pages/gestion-unites/gestion-unites.component';
import { ParametrageChapitreComponent } from './pages/parametrage-chapitre/parametrage-chapitre.component';
import { ListeMatieresComponent } from './pages/liste-matieres/liste-matieres.component';
import { GestionDesInscriptionComponent } from './pages/gestiondesinscription/gestiondesinscription.component';
import { SharedModule } from '../shared/shared.module';


@NgModule({
  declarations: [
    
    GestionRolesComponent,
    PermissionsComponent,
    GestionutilisateurComponent,
   
    FonctionnalitesComponent,
         FeatureAssignmentComponent,
         GestionParcoursComponent,
         EchelleConnaissanceComponent,
         CategorieComponent,
        
         GestionElementConstitutifComponent,
         GestionChapitreComponent,
         GestionUnitesComponent,
         ParametrageChapitreComponent,
         ListeMatieresComponent,
         
         GestionDesInscriptionComponent,
         
    
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    AngularEditorModule,
     SharedModule 
   // Import SharedModule to use GestionQuestionnaireComponent
  ]
})
export class AdminModule { }
