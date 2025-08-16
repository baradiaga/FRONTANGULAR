import { Component } from '@angular/core';

@Component({
  selector: 'app-parametrage-chapitre',
  templateUrl: './parametrage-chapitre.component.html',
  styleUrls: ['./parametrage-chapitre.component.css']
})
export class ParametrageChapitreComponent {
  niveau: number = 1;
  matiereSelectionnee: string = '';
  matieres: string[] = ['Mathématiques', 'Physique', 'Chimie'];
  titre: string = '';
  objectif: string = '';
  sections: { titre: string }[] = [{ titre: '' }];
  afficherTableau: boolean = false;

  majStructure() {
    this.sections = Array(this.niveau).fill(null).map(() => ({ titre: '' }));
  }

  ajouterSection() {
    this.sections.push({ titre: '' });
  }

  supprimerSection(index: number) {
    if (this.sections.length > 1) {
      this.sections.splice(index, 1);
    }
  }

  enregistrerChapitre() {
    const chapitre = {
      matiere: this.matiereSelectionnee,
      titre: this.titre,
      niveau: this.niveau,
      objectif: this.objectif,
      sections: this.sections  // on garde uniquement les titres
    };

    const chapitres: any[] = JSON.parse(localStorage.getItem('chapitres') || '[]');
    chapitres.push(chapitre);
    localStorage.setItem('chapitres', JSON.stringify(chapitres));

    console.log('Chapitre enregistré localement:', chapitre);

    // Réinitialiser les champs
    this.titre = '';
    this.sections = [{ titre: '' }];
  }

  toggleTableau() {
    this.afficherTableau = !this.afficherTableau;
  }

  trackByIndex(index: number): number {
    return index;
  }

  effacerChapitres() {
    localStorage.removeItem('chapitres');
    console.log('Tous les chapitres ont été supprimés du localStorage.');
  }
}
