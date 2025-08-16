import { Injectable } from '@angular/core';
import { Observable, of, forkJoin } from 'rxjs';
import { map } from 'rxjs/operators';
import { TestService, ResultatTest } from './test.service';

export interface Chapitre {
  id: number;
  titre: string;
  matiere: string;
  niveau: number;
}

export interface ProgressionEtudiant {
  etudiantId: number;
  totalChapitres: number;
  chapitresTestes: number;
  pourcentageProgression: number;
  derniereActivite?: Date;
}

export interface ParcoursItem {
  chapitreId: number;
  titreChapitre: string;
  matiere: string;
  typeParcours: 'recommande' | 'choisi' | 'mixte';
  score?: number;
  statut: 'non_teste' | 'teste' | 'en_cours' | 'termine';
  dateTest?: Date;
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

  constructor(private testService: TestService) {}

  /**
   * Calcule la progression d'un étudiant basée sur les tests effectués
   * @param etudiantId ID de l'étudiant
   * @returns Observable contenant la progression de l'étudiant
   */
  getProgressionEtudiant(etudiantId: number): Observable<ProgressionEtudiant> {
    return forkJoin({
      resultats: this.testService.getResultatsEtudiant(etudiantId),
      chapitres: this.getChapitresDisponibles(etudiantId)
    }).pipe(
      map(({ resultats, chapitres }) => {
        const totalChapitres = chapitres.length;
        const chapitresTestes = resultats.length;
        const pourcentageProgression = totalChapitres > 0 ? Math.round((chapitresTestes / totalChapitres) * 100) : 0;
        
        // Trouver la dernière activité
        const derniereActivite = resultats.length > 0 
          ? new Date(Math.max(...resultats.map(r => r.dateTest?.getTime() || 0)))
          : undefined;

        return {
          etudiantId,
          totalChapitres,
          chapitresTestes,
          pourcentageProgression,
          derniereActivite
        };
      })
    );
  }

  /**
   * Détermine le type de parcours basé sur le score du test
   * @param score Score obtenu au test (en pourcentage)
   * @returns Type de parcours
   */
  determinerTypeParcours(score: number): 'recommande' | 'choisi' | 'mixte' {
    if (score < 33) {
      return 'recommande';
    } else if (score >= 66) {
      return 'choisi';
    } else {
      return 'mixte';
    }
  }

  /**
   * Calcule le pourcentage de réussite
   * @param bonnesReponses Nombre de bonnes réponses
   * @param totalQuestions Nombre total de questions
   * @returns Pourcentage de réussite
   */
  calculerPourcentage(bonnesReponses: number, totalQuestions: number): number {
    if (totalQuestions === 0) return 0;
    return Math.round((bonnesReponses / totalQuestions) * 100);
  }

  /**
   * Récupère les parcours d'un étudiant basés sur ses résultats de tests
   * @param etudiantId ID de l'étudiant
   * @returns Observable contenant les données des parcours
   */
  getParcoursEtudiant(etudiantId: number): Observable<ParcoursData> {
    return forkJoin({
      resultats: this.testService.getResultatsEtudiant(etudiantId),
      chapitres: this.getChapitresDisponibles(etudiantId) // Récupère les chapitres disponibles
    }).pipe(
      map(({ resultats, chapitres }) => this.organiserParcours(resultats, chapitres))
    );
  }

  /**
   * Organise les résultats de tests en parcours
   * @param resultats Résultats des tests de l'étudiant
   * @returns Données organisées par type de parcours
   */
  private organiserParcours(resultats: ResultatTest[], chapitres: Chapitre[]): ParcoursData {
    const parcours: ParcoursData = {
      recommandes: [],
      choisis: [],
      mixtes: []
    };

    const chapitresMap = new Map<number, Chapitre>();
    chapitres.forEach(chapitre => chapitresMap.set(chapitre.id, chapitre));

    const resultatsMap = new Map<number, ResultatTest>();
    resultats.forEach(resultat => {
      if (resultat.chapitreId) {
        resultatsMap.set(resultat.chapitreId, resultat);
      }
    });

    // Traiter tous les chapitres disponibles
    chapitres.forEach(chapitre => {
      const resultat = resultatsMap.get(chapitre.id);
      
      if (resultat) {
        // Chapitre testé - déterminer le type de parcours basé sur le score
        const score = resultat.score || this.calculerPourcentage(resultat.bonnesReponses, resultat.totalQuestions);
        const typeParcours = this.determinerTypeParcours(score);
        
        const parcoursItem: ParcoursItem = {
          chapitreId: chapitre.id,
          titreChapitre: chapitre.titre,
          matiere: chapitre.matiere,
          typeParcours: typeParcours,
          score: score,
          statut: 'teste',
          dateTest: resultat.dateTest
        };

        switch (typeParcours) {
          case 'recommande':
            parcours.recommandes.push(parcoursItem);
            break;
          case 'choisi':
            parcours.choisis.push(parcoursItem);
            break;
          case 'mixte':
            parcours.mixtes.push(parcoursItem);
            break;
        }
      } else {
        // Chapitre non testé - ajouter comme disponible pour test
        const parcoursItem: ParcoursItem = {
          chapitreId: chapitre.id,
          titreChapitre: chapitre.titre,
          matiere: chapitre.matiere,
          typeParcours: 'mixte', // Par défaut, jusqu'à ce qu'il soit testé
          score: undefined,
          statut: 'non_teste'
        };

        // Les chapitres non testés vont dans la catégorie mixte par défaut
        parcours.mixtes.push(parcoursItem);
      }
    });

    return parcours;
  }

  /**
   * Récupère les chapitres disponibles pour un étudiant
   * @param etudiantId ID de l'étudiant
   * @returns Observable contenant la liste des chapitres
   */
  getChapitresDisponibles(etudiantId: number): Observable<Chapitre[]> {
    // Données de test enrichies
    const chapitresTest: Chapitre[] = [
      { id: 1, titre: 'Algèbre de base', matiere: 'Mathématiques', niveau: 1 },
      { id: 2, titre: 'Équations du premier degré', matiere: 'Mathématiques', niveau: 1 },
      { id: 3, titre: 'Géométrie plane', matiere: 'Mathématiques', niveau: 1 },
      { id: 4, titre: 'Fonctions linéaires', matiere: 'Mathématiques', niveau: 2 },
      { id: 5, titre: 'Mécanique classique', matiere: 'Physique', niveau: 1 },
      { id: 6, titre: 'Électricité de base', matiere: 'Physique', niveau: 1 },
      { id: 7, titre: 'Thermodynamique', matiere: 'Physique', niveau: 2 },
      { id: 8, titre: 'Optique géométrique', matiere: 'Physique', niveau: 2 },
      { id: 9, titre: 'Chimie organique', matiere: 'Chimie', niveau: 1 },
      { id: 10, titre: 'Réactions chimiques', matiere: 'Chimie', niveau: 1 }
    ];
    
    return of(chapitresTest);
  }

  /**
   * Met à jour le statut d'un parcours
   * @param chapitreId ID du chapitre
   * @param nouveauStatut Nouveau statut du parcours
   * @returns Observable de confirmation
   */
  mettreAJourStatutParcours(chapitreId: number, nouveauStatut: 'disponible' | 'en_cours' | 'termine'): Observable<boolean> {
    // Ici, on ferait un appel API pour mettre à jour le statut
    // Pour l'instant, on simule une réponse positive
    return of(true);
  }

  /**
   * Ajoute un chapitre au parcours choisi de l'étudiant
   * @param etudiantId ID de l'étudiant
   * @param chapitreId ID du chapitre
   * @returns Observable de confirmation
   */
  ajouterAuParcoursChoisi(etudiantId: number, chapitreId: number): Observable<boolean> {
    // Appel API pour ajouter le chapitre au parcours choisi
    return of(true);
  }

  /**
   * Retire un chapitre du parcours choisi de l'étudiant
   * @param etudiantId ID de l'étudiant
   * @param chapitreId ID du chapitre
   * @returns Observable de confirmation
   */
  retirerDuParcoursChoisi(etudiantId: number, chapitreId: number): Observable<boolean> {
    // Appel API pour retirer le chapitre du parcours choisi
    return of(true);
  }

  /**
   * Génère un parcours mixte basé sur les parcours recommandés et choisis
   * @param etudiantId ID de l'étudiant
   * @returns Observable contenant le parcours mixte
   */
  genererParcoursMixte(etudiantId: number): Observable<ParcoursItem[]> {
    return this.getParcoursEtudiant(etudiantId).pipe(
      map(parcours => {
        // Combine les parcours recommandés et choisis pour créer un parcours mixte
        const parcoursMixte: ParcoursItem[] = [];
        
        // Ajouter tous les parcours recommandés (priorité haute)
        parcours.recommandes.forEach(item => {
          parcoursMixte.push({
            ...item,
            typeParcours: 'mixte'
          });
        });
        
        // Ajouter une sélection des parcours choisis
        parcours.choisis.slice(0, 3).forEach(item => {
          parcoursMixte.push({
            ...item,
            typeParcours: 'mixte'
          });
        });
        
        return parcoursMixte;
      })
    );
  }
}

