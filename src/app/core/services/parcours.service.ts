import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

// ---- Interfaces ----
export interface Chapitre {
  id: number;
  titre: string;
  matiere: string;
  niveau: string;
}

export interface ParcoursItem {
  id: number;
  chapitreId: number;
  titreChapitre: string;
  matiere: string;
  score: number;        // ✅ toujours défini car test déjà terminé
  dateTest: string;     // ✅ idem
}

export interface ParcoursData {
  recommandes: ParcoursItem[];
  choisis: ParcoursItem[];
  mixtes: ParcoursItem[];
}

@Injectable({
  providedIn: 'root'
})
export class ParcoursService {
  private parcoursData: ParcoursData = {
    recommandes: [
      { id: 1, chapitreId: 1, titreChapitre: 'Chapitre 1', matiere: 'Mathématiques', score: 33, dateTest: '2025-06-01' },
      { id: 2, chapitreId: 2, titreChapitre: 'Chapitre 2', matiere: 'Mathématiques', score: 75, dateTest: '2025-06-10' },
      { id: 3, chapitreId: 3, titreChapitre: 'Chapitre 3', matiere: 'Informatique', score: 40, dateTest: '2025-07-15' }
    ],
    choisis: [
      { id: 4, chapitreId: 4, titreChapitre: 'Chapitre 4', matiere: 'Physique', score: 55, dateTest: '2025-05-10' },
      { id: 5, chapitreId: 5, titreChapitre: 'Chapitre 5', matiere: 'Physique', score: 68, dateTest: '2025-07-01' }
    ],
    mixtes: [
      { id: 6, chapitreId: 6, titreChapitre: 'Chapitre 6', matiere: 'Mathématiques', score: 82, dateTest: '2025-06-25' },
      { id: 7, chapitreId: 7, titreChapitre: 'Chapitre 7', matiere: 'Informatique', score: 90, dateTest: '2025-06-30' },
      { id: 6, chapitreId: 6, titreChapitre: 'Chapitre 1', matiere: 'Mathématiques', score: 82, dateTest: '2025-06-25' },
      { id: 7, chapitreId: 7, titreChapitre: 'Chapitre 2', matiere: 'Informatique', score: 90, dateTest: '2025-06-30' }
    ]
  };

  getParcoursEtudiant(etudiantId: number): Observable<ParcoursData> {
    return of(this.parcoursData);
  }
}
