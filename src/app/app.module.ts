import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { AngularEditorModule } from '@kolkov/angular-editor';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

// Components
import { LoginComponent } from './features/authentication/components/login/login.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { UserListComponent } from './features/admin/components/user-list/user-list.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { MatieresReprendreComponent } from './features/curriculum/components/matieres-reprendre/matieres-reprendre.component';
import { PublicLayoutComponent } from './core/layouts/public-layout/public-layout.component';
import { PrivateLayoutComponent } from './core/layouts/private-layout/private-layout.component';
import { SyllabusComponent } from './features/curriculum/components/syllabus/syllabus.component';
import { TestsListComponent } from './features/student/components/tests-list/tests-list.component';
import { RecommendationComponent } from './features/student/components/recommendation/recommendation.component';
import { ParcourecommendeComponent } from './features/student/components/parcourrecommende/parcourrecommende.component';
import { ParcourchoisComponent } from './features/student/components/parcourchoisi/parcourchoisi.component';
import { ProfilutilisateurComponent } from './shared/components/profilutilisateur/profilutilisateur.component';
import { ModificationmotdepassComponent } from './shared/components/modificationmotdepass/modificationmotdepass.component';
import { ModificationprofilComponent } from './shared/components/modificationprofil/modificationprofil.component';
import { TestdeconnaissanceComponent } from './features/student/components/testdeconnaissance/testdeconnaissance.component';
import { ResultatsComponent } from './features/student/components/resultats/resultats.component';
import { ResourcepedagogiqueComponent } from './features/curriculum/components/resourcepedagogique/resourcepedagogique.component';
import { SequencesComponent } from './features/curriculum/components/sequences/sequences.component';
import { ActivitesComponent } from './features/curriculum/components/activites/activites.component';
import { EvaluationsComponent } from './features/curriculum/components/evaluations/evaluations.component';
import { SidebarComponent } from './shared/components/sidebar/sidebar.component';
import { DashboardDirective } from './shared/directives/dashboard.directive';
import { EtudiantLayoutComponent } from './core/layouts/etudiant-layout/etudiant-layout.component';
import { DashboardComponent } from './features/admin/components/dashboard/dashboard.component';
import { CategoriesComponent } from './features/curriculum/components/categories/categories.component';
import { ParcourmixteComponent } from './features/student/components/parcourmixte/parcourmixte.component';
import { ParcoursComponent } from './features/student/components/parcours/parcours.component';
import { ChapitreDetailComponent } from './features/student/components/chapitre-detail/chapitre-detail.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    NavbarComponent,
    UserListComponent,
    FooterComponent,
    MatieresReprendreComponent,
    PublicLayoutComponent,
    PrivateLayoutComponent,
    SyllabusComponent,
    TestsListComponent,
    RecommendationComponent,
    ParcourecommendeComponent,   // ✅ ajouté ici
    ParcourchoisComponent,
    ProfilutilisateurComponent,
    ModificationmotdepassComponent,
    ModificationprofilComponent,
    TestdeconnaissanceComponent,
    ResultatsComponent,
    ResourcepedagogiqueComponent,
    SequencesComponent,
    ActivitesComponent,
    EvaluationsComponent,
    SidebarComponent,
    DashboardDirective,
    EtudiantLayoutComponent,
    DashboardComponent,
    CategoriesComponent,
    ParcourmixteComponent,
    ParcoursComponent,
    ChapitreDetailComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,          // ✅ nécessaire pour ngModel
    ReactiveFormsModule,
    RouterModule,
    HttpClientModule,
    AngularEditorModule
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
