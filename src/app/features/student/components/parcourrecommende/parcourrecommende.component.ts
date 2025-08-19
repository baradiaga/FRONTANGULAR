import { Component } from '@angular/core';

interface ChapitreRecommande {
  id: number;
  nom: string;
  matiere: string;
  score: number;
  raison: string;
  statut: 'non commencé' | 'en cours' | 'terminé';
}

@Component({
  selector: 'app-parcourecommende',
  templateUrl: './parcourrecommende.component.html',
  styleUrls: ['./parcourrecommende.component.css']
})
export class ParcourecommendeComponent {

  triPar: 'score' | 'matiere' = 'score';
  matiereSelectionnee: string | null = null;
  searchMatiere: string = '';
  chapitres: ChapitreRecommande[] = [
    { id: 1, nom: 'Équations du 1er degré', matiere: 'Mathématiques', score: 40, raison: 'Note faible au test initial', statut: 'non commencé' },
    { id: 2, nom: 'Bases de la grammaire', matiere: 'Français', score: 35, raison: 'Note faible au test initial', statut: 'non commencé' },
    { id: 3, nom: 'Lois de Newton', matiere: 'Physique', score: 42, raison: 'Note faible au test initial', statut: 'non commencé' },
    { id: 4, nom: 'Probabilités', matiere: 'Mathématiques', score: 50, raison: 'Progression nécessaire', statut: 'non commencé' },
    { id: 4, nom: 'expression ecrite', matiere: 'anglais', score: 50, raison: 'Progression nécessaire', statut: 'non commencé' }
  ];

  // Récupérer la liste unique des matières
  get matieres(): string[] {
    return [...new Set(this.chapitres.map(c => c.matiere))];
  }
get matieresFiltres(): string[] {
  return this.matieres.filter(m =>
    !this.searchMatiere || m.toLowerCase().includes(this.searchMatiere.toLowerCase())
  );
}
  // Récupérer les chapitres filtrés selon la matière choisie
  get chapitresFiltres(): ChapitreRecommande[] {
    let result = [...this.chapitres];

    if (this.matiereSelectionnee) {
      result = result.filter(c => c.matiere === this.matiereSelectionnee);
    }

    // Tri
    if (this.triPar === 'score') {
      result.sort((a, b) => a.score - b.score);
    } else if (this.triPar === 'matiere') {
      result.sort((a, b) => a.matiere.localeCompare(b.matiere));
    }

    return result;
  }

  // Corrigé pour accepter null
  changerMatiere(matiere: string | null) {
    this.matiereSelectionnee = matiere;
  }

  // Corrigé pour accepter tous les statuts
  changerStatut(chapitre: ChapitreRecommande, nouveauStatut: 'non commencé' | 'en cours' | 'terminé') {
    chapitre.statut = nouveauStatut;
  }
}
