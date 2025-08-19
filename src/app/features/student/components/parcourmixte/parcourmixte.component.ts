import { Component } from '@angular/core';
import { Chapitre } from '../../../../core/models/chapter.model';

@Component({
  selector: 'app-parcourmixte',
  templateUrl: './parcourmixte.component.html',
  styleUrls: ['./parcourmixte.component.css']
})
export class ParcourmixteComponent {
  typeParcours: string = '';
  chapitres: Chapitre[] = [
    {
      id: 1,
      nom: 'Chapitre 1',
      matiere: 'Mathématiques',
      score: 85,
      raison: 'Basé sur ton test',
      statut: 'en cours',
      type: 'recommande'
    },
    {
      id: 2,
      nom: 'Chapitre 2',
      matiere: 'Physique',
      statut: 'non commencé',
      type: 'choisi'
    },
    {
      id: 3,
      nom: 'Chapitre 3',
      matiere: 'Informatique',
      score: 92,
      raison: 'Bonne progression',
      statut: 'terminé',
      type: 'recommande'
    }
  ];

  terminerChapitre(chapitre: Chapitre) {
    chapitre.statut = 'terminé';
  }

  reinitialiserChapitre(chapitre: Chapitre) {
    chapitre.statut = 'non commencé';
  }
}
