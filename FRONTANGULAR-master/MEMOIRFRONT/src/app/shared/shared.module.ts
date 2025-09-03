import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { AngularEditorModule } from '@kolkov/angular-editor';
// Import du composant depuis le module enseignant
import { GestionQuestionnaireComponent } from '../features/enseignant/components/gestion-questionnaire/gestion-questionnaire.component';

@NgModule({
  declarations: [
    GestionQuestionnaireComponent // Déclaré ici
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
     AngularEditorModule
  ],
  exports: [
    GestionQuestionnaireComponent, // Exporté pour utilisation dans AdminModule
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
     AngularEditorModule
  ]
})
export class SharedModule {}
