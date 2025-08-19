import { Component, Input } from '@angular/core';

export interface ChapitreChoisi {
  id: number;
  nom: string;
  matiere: string;
  score: number; // 0-100
  raison: string;
  statut: 'non commencé' | 'en cours' | 'terminé';
}

@Component({
  selector: 'app-parcourchoisi',
  templateUrl: './parcourchoisi.component.html',
  styleUrls: ['./parcourchoisi.component.css']
})
export class ParcourchoisComponent {

  // Données (optionnellement injectées de l'extérieur)
  @Input() chapitresInput: ChapitreChoisi[] | null = null;

  // Données par défaut (si aucune entrée fournie)
  private _chapitresDefaut: ChapitreChoisi[] = [
    { id: 11, nom: 'Systèmes linéaires', matiere: 'Mathématiques', score: 55, raison: 'Choisi pour révision', statut: 'non commencé' },
    { id: 12, nom: 'Conjugaison avancée', matiere: 'Français', score: 62, raison: 'Choisi par l’étudiant', statut: 'non commencé' },
    { id: 13, nom: 'Optique géométrique', matiere: 'Physique', score: 48, raison: 'Choisi pour approfondir', statut: 'non commencé' },
    { id: 14, nom: 'Statistiques', matiere: 'Mathématiques', score: 70, raison: 'Choisi (projet en cours)', statut: 'en cours' }
  ];

  triPar: 'score' | 'matiere' = 'score';
  ordreAsc = true;
  matiereSelectionnee: string | null = null;
  searchMatiere = '';

  // Source de vérité des chapitres
  get chapitres(): ChapitreChoisi[] {
    return this.chapitresInput && this.chapitresInput.length > 0
      ? this.chapitresInput
      : this._chapitresDefaut;
  }

  // Liste unique des matières
  get matieres(): string[] {
    return [...new Set(this.chapitres.map(c => c.matiere))].sort((a, b) => a.localeCompare(b));
  }

  // Filtre de la barre de recherche matières
  get matieresFiltres(): string[] {
    const q = this.searchMatiere?.toLowerCase() ?? '';
    return this.matieres.filter(m => !q || m.toLowerCase().includes(q));
  }

  // Chapitres filtrés + triés
  get chapitresFiltres(): ChapitreChoisi[] {
    let result = [...this.chapitres];

    if (this.matiereSelectionnee) {
      result = result.filter(c => c.matiere === this.matiereSelectionnee);
    }

    if (this.triPar === 'score') {
      result.sort((a, b) => a.score - b.score);
    } else {
      result.sort((a, b) => a.matiere.localeCompare(b.matiere));
    }

    if (!this.ordreAsc) {
      result.reverse();
    }

    return result;
  }

  changerMatiere(matiere: string | null) {
    this.matiereSelectionnee = matiere;
  }

  changerStatut(chapitre: ChapitreChoisi, nouveauStatut: 'non commencé' | 'en cours' | 'terminé') {
    chapitre.statut = nouveauStatut;
  }

  toggleOrdre() {
    this.ordreAsc = !this.ordreAsc;
  }
}
