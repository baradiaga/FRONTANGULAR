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

  chapitres: ChapitreRecommande[] = [
    { id: 1, nom: 'Équations du 1er degré', matiere: 'Mathématiques', score: 40, raison: 'Note faible au test initial', statut: 'non commencé' },
    { id: 2, nom: 'Bases de la grammaire', matiere: 'Français', score: 35, raison: 'Note faible au test initial', statut: 'non commencé' },
    { id: 3, nom: 'Lois de Newton', matiere: 'Physique', score: 42, raison: 'Note faible au test initial', statut: 'non commencé' }
  ];

  get chapitresTries(): ChapitreRecommande[] {
    if (this.triPar === 'score') {
      return [...this.chapitres].sort((a, b) => a.score - b.score);
    }
    if (this.triPar === 'matiere') {
      return [...this.chapitres].sort((a, b) => a.matiere.localeCompare(b.matiere));
    }
    return this.chapitres;
  }

  changerTri(critere: 'score' | 'matiere') {
    this.triPar = critere;
  }

  afficherDetails(chapitre: ChapitreRecommande) {
    alert(`📖 Détails du chapitre : ${chapitre.nom} (${chapitre.matiere})`);
  }

  accederRessources(chapitre: ChapitreRecommande) {
    alert(`🎯 Accès aux ressources pour : ${chapitre.nom}`);
  }

  changerStatut(chapitre: ChapitreRecommande, nouveauStatut: 'en cours' | 'terminé') {
    chapitre.statut = nouveauStatut;
  }
}
