import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { FonctionnaliteService, FeatureGroup } from '../services/FonctionnaliteService';

@Component({
  selector: 'app-fonctionnalites',
  templateUrl: './fonctionnalites.component.html',
  styleUrls: ['./fonctionnalites.component.css']
})
export class FonctionnalitesComponent implements OnInit, OnDestroy {

  fonctionnalites: FeatureGroup[] = [];
  
  afficherFormulaire = false;
  afficherListe = true;  // <-- Ajout

  modeEditionModule = false;
  modeEditionSousModule = false;

  indexEditionModule: number | null = null;
  indexEditionSousModule: number | null = null;

  nomModule = '';
  nomSousModule = '';
  nouveauxSousModules: string[] = [];

  modulesOuverts: Set<number> = new Set();

  private subs: Subscription[] = [];

  constructor(private fonctionService: FonctionnaliteService) {}

  ngOnInit(): void {
    this.loadFeatures();
  }

  ngOnDestroy(): void {
    this.subs.forEach(sub => sub.unsubscribe());
  }

  loadFeatures() {
    const sub = this.fonctionService.fonctionnalites$.subscribe(features => {
      this.fonctionnalites = features;
    });
    this.subs.push(sub);
  }

  toggleFormulaire() {
    this.afficherFormulaire = !this.afficherFormulaire;
    if (!this.afficherFormulaire) {
      this.resetForm();
    }
  }

  toggleListe() {
    this.afficherListe = !this.afficherListe;
  }

  resetForm() {
    this.modeEditionModule = false;
    this.modeEditionSousModule = false;
    this.indexEditionModule = null;
    this.indexEditionSousModule = null;
    this.nomModule = '';
    this.nomSousModule = '';
    this.nouveauxSousModules = [];
  }

  ajouterSousModuleTemp() {
    const trimmed = this.nomSousModule.trim();
    if (trimmed) {
      this.nouveauxSousModules.push(trimmed);
      this.nomSousModule = '';
    }
  }

  supprimerSousModuleTemp(index: number) {
    this.nouveauxSousModules.splice(index, 1);
  }

  ajouterModule() {
    const trimmedModule = this.nomModule.trim();
    if (!trimmedModule) return;

    const nouveauModule: FeatureGroup = {
      module: trimmedModule,
      subFeatures: [...this.nouveauxSousModules]
    };

    const sub = this.fonctionService.ajouterModule(nouveauModule).subscribe(() => {
      this.toggleFormulaire();
    });
    this.subs.push(sub);
  }

  modifierModule(index: number) {
    this.modeEditionModule = true;
    this.modeEditionSousModule = false;
    this.indexEditionModule = index;
    this.nomModule = this.fonctionnalites[index].module;
    this.nouveauxSousModules = [...this.fonctionnalites[index].subFeatures];
    this.afficherFormulaire = true;
  }

  enregistrerModificationModule() {
    if (this.indexEditionModule === null) return;
    const trimmedModule = this.nomModule.trim();
    if (!trimmedModule) return;

    const moduleModifie: FeatureGroup = {
      module: trimmedModule,
      subFeatures: [...this.nouveauxSousModules]
    };

    const sub = this.fonctionService.modifierModule(this.indexEditionModule, moduleModifie).subscribe(() => {
      this.resetForm();
      this.afficherFormulaire = false;
    });
    this.subs.push(sub);
  }

  supprimerModule(index: number) {
    const sub = this.fonctionService.supprimerModule(index).subscribe(() => {
      this.modulesOuverts.delete(index);
    });
    this.subs.push(sub);
  }

  modifierSousModule(moduleIndex: number, sousModuleIndex: number) {
    this.modeEditionSousModule = true;
    this.modeEditionModule = false;
    this.indexEditionModule = moduleIndex;
    this.indexEditionSousModule = sousModuleIndex;
    this.nomSousModule = this.fonctionnalites[moduleIndex].subFeatures[sousModuleIndex];
    this.afficherFormulaire = true;
  }

  enregistrerModificationSousModule() {
    if (this.indexEditionModule === null || this.indexEditionSousModule === null) return;
    const trimmedSousModule = this.nomSousModule.trim();
    if (!trimmedSousModule) return;

    const sub = this.fonctionService
      .modifierSousModule(this.indexEditionModule, this.indexEditionSousModule, trimmedSousModule)
      .subscribe(() => {
        this.resetForm();
        this.afficherFormulaire = false;
      });
    this.subs.push(sub);
  }

  supprimerSousModule(moduleIndex: number, sousModuleIndex: number) {
    const sub = this.fonctionService.supprimerSousModule(moduleIndex, sousModuleIndex).subscribe();
    this.subs.push(sub);
  }

  ajouterSousModule(moduleIndex: number) {
    const trimmed = this.nomSousModule.trim();
    if (!trimmed) return;

    const sub = this.fonctionService.ajouterSousModule(moduleIndex, trimmed).subscribe(() => {
      this.nomSousModule = '';
    });
    this.subs.push(sub);
  }

  toggleModuleOuvert(index: number): void {
    if (this.modulesOuverts.has(index)) {
      this.modulesOuverts.delete(index);
    } else {
      this.modulesOuverts.add(index);
    }
  }

  estModuleOuvert(index: number): boolean {
    return this.modulesOuverts.has(index);
  }
}
