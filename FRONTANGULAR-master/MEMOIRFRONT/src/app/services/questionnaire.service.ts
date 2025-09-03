import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

export interface Reponse {
  texte: string;
  correcte: boolean;
}

export interface Question {
  id?: string;
  type: 'qcm' | 'qcu' | 'vrai_faux' | 'texte_libre';
  enonce: string;
  points: number;
  difficulte: 'facile' | 'moyen' | 'difficile';
  reponses: Reponse[];
  reponseVraiFaux?: boolean;
  explication?: string;
  chapitre?: string;
  theme?: string;
}

export interface Questionnaire {
  id?: string;
  titre: string;
  matiere: string;
  chapitre: string; 
  duree?: number;
  description?: string;
  questions: Question[];
  dateCreation: Date;
  auteur: string;
  statut?: 'brouillon' | 'publie' | 'archive';
}


export interface ParametresGeneration {
  titre: string;
  matiere: string;
  nombreQuestions: number;
  duree?: number;
  chapitres: string[];
  typesQuestions: {
    qcm: boolean;
    qcu: boolean;
    vraiFaux: boolean;
    texteLibre: boolean;
  };
  instructions?: string;
  contenuSource?: string;
  fichierSource?: File;
}

export interface Chapitre {
  id: string;
  titre: string;
  matiere: string;
  chapitre: string; 
  contenu?: string;
  objectifs?: string[];
}

@Injectable({
  providedIn: 'root'
})
export class QuestionnaireService {
  private apiUrl = 'http://localhost:5000/api';
  private httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' })
  };

  constructor(private http: HttpClient) {}

  // ===== QUESTIONNAIRES =====

  getQuestionnaires(): Observable<Questionnaire[]> {
    return this.http.get<Questionnaire[]>(`${this.apiUrl}/questionnaires`)
      .pipe(catchError(() => of([])));
  }

  getQuestionnaire(id: string): Observable<Questionnaire> {
    return this.http.get<Questionnaire>(`${this.apiUrl}/questionnaires/${id}`)
      .pipe(catchError(() => of({} as Questionnaire)));
  }

  sauvegarderQuestionnaire(questionnaire: Questionnaire): Observable<Questionnaire> {
    if (questionnaire.id) return this.updateQuestionnaire(questionnaire);
    return this.createQuestionnaire(questionnaire);
  }

  private createQuestionnaire(questionnaire: Questionnaire): Observable<Questionnaire> {
    return this.http.post<Questionnaire>(`${this.apiUrl}/questionnaires`, questionnaire, this.httpOptions)
      .pipe(catchError(() => of(questionnaire)));
  }

  private updateQuestionnaire(questionnaire: Questionnaire): Observable<Questionnaire> {
    return this.http.put<Questionnaire>(`${this.apiUrl}/questionnaires/${questionnaire.id}`, questionnaire, this.httpOptions)
      .pipe(catchError(() => of(questionnaire)));
  }

  supprimerQuestionnaire(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/questionnaires/${id}`, this.httpOptions)
      .pipe(catchError(() => of({})));
  }

  // ===== CHAPITRES =====

  getChapitres(matiere?: string): Observable<Chapitre[]> {
    let url = `${this.apiUrl}/chapitres`;
    if (matiere) url += `?matiere=${encodeURIComponent(matiere)}`;
    return this.http.get<Chapitre[]>(url).pipe(catchError(() => of([])));
  }

  getContenuChapitre(chapitreId: string): Observable<string> {
    return this.http.get<{contenu: string}>(`${this.apiUrl}/chapitres/${chapitreId}/contenu`)
      .pipe(
        catchError(() => of({ contenu: '' } as { contenu: string })),
        // extraire seulement le contenu
        (source) => new Observable<string>(observer => source.subscribe(resp => observer.next(resp.contenu)))
      );
  }

  // ===== TESTS ÉTUDIANT =====

  // Récupère les questionnaires disponibles pour une matière pour l'étudiant
  getQuestionnairesEtudiant(matiere: string): Observable<Questionnaire[]> {
    return this.http.get<Questionnaire[]>(`${this.apiUrl}/questionnaires?matiere=${encodeURIComponent(matiere)}&statut=publie`)
      .pipe(catchError(() => of([])));
  }

  // ===== GÉNÉRATION AUTOMATIQUE (simulation) =====
  genererQuestionnaireAutomatique(parametres: ParametresGeneration): Observable<Questionnaire> {
    // Ici tu peux mettre l'appel API réel ou simuler
    return new Observable<Questionnaire>(observer => {
      const questions: Question[] = [];
      const types: Question['type'][] = [];
      if (parametres.typesQuestions.qcm) types.push('qcm');
      if (parametres.typesQuestions.qcu) types.push('qcu');
      if (parametres.typesQuestions.vraiFaux) types.push('vrai_faux');
      if (parametres.typesQuestions.texteLibre) types.push('texte_libre');

      for (let i = 0; i < parametres.nombreQuestions; i++) {
        const type: Question['type'] = types[Math.floor(Math.random() * types.length)];
        const question: Question = {
          id: `q_${Date.now()}_${i}`,
          type: type,
          enonce: `Question ${i+1}`,
          points: 1,
          difficulte: 'moyen',
          reponses: [],
          chapitre: parametres.chapitres[Math.floor(Math.random() * parametres.chapitres.length)],
        };
        if (type === 'qcm' || type === 'qcu') {
          question.reponses.push({ texte: 'Réponse A', correcte: true });
          question.reponses.push({ texte: 'Réponse B', correcte: false });
        } else if (type === 'vrai_faux') {
          question.reponseVraiFaux = true;
        }
        questions.push(question);
      }

      const questionnaire: Questionnaire = {
        id: `gen_${Date.now()}`,
        titre: parametres.titre,
        matiere: parametres.matiere,
        chapitre: parametres.chapitres[0] || '',
        questions: questions,
        dateCreation: new Date(),
        auteur: 'Système (auto)',
      };

      setTimeout(() => {
        observer.next(questionnaire);
        observer.complete();
      }, 1000);
    });
  }
  // Dans QuestionnaireService
getQuestionnairesMock(): Observable<Questionnaire[]> {
  const exemples: Questionnaire[] = [
    // 🔹 Mathématiques
    {
      id: '1',
      titre: 'Analyse : Suites et Séries',
      matiere: 'Mathématiques',
      chapitre: 'Analyse - Chapitre 1',
      duree: 30,
      description: 'Test sur les suites numériques et les séries de fonctions',
      questions: [
        {
          id: 'q1',
          type: 'qcm',
          enonce: 'La suite (u_n) définie par u_n = 1/n converge vers :',
          points: 2,
          difficulte: 'facile',
          reponses: [
            { texte: '0', correcte: true },
            { texte: '1', correcte: false },
            { texte: '∞', correcte: false },
          ]
        },
        {
          id: 'q2',
          type: 'qcu',
          enonce: 'La série ∑(1/n²) est :',
          points: 2,
          difficulte: 'moyen',
          reponses: [
            { texte: 'Divergente', correcte: false },
            { texte: 'Convergente', correcte: true },
          ]
        }
      ],
      dateCreation: new Date(),
      auteur: 'Pr. Diop',
      statut: 'publie'
    },

    // 🔹 Informatique
    {
      id: '2',
      titre: 'Algorithmique : Complexité',
      matiere: 'Informatique',
      chapitre: 'Algorithmique - Chapitre 2',
      duree: 25,
      description: 'Analyse de la complexité temporelle et spatiale',
      questions: [
        {
          id: 'q3',
          type: 'qcm',
          enonce: 'La complexité de la recherche dichotomique est :',
          points: 2,
          difficulte: 'facile',
          reponses: [
            { texte: 'O(n)', correcte: false },
            { texte: 'O(log n)', correcte: true },
            { texte: 'O(n²)', correcte: false }
          ]
        },
        {
          id: 'q4',
          type: 'qcu',
          enonce: 'Quelle structure de données permet l’accès direct en O(1) ?',
          points: 2,
          difficulte: 'moyen',
          reponses: [
            { texte: 'Table de hachage', correcte: true },
            { texte: 'Liste chaînée', correcte: false },
            { texte: 'Pile', correcte: false }
          ]
        }
      ],
      dateCreation: new Date(),
      auteur: 'Dr. Sow',
      statut: 'publie'
    },

    // 🔹 Chimie
    {
      id: '3',
      titre: 'Chimie organique : Groupes fonctionnels',
      matiere: 'Chimie',
      chapitre: 'Chimie Organique - Chapitre 1',
      duree: 20,
      description: 'Identification des groupes fonctionnels usuels',
      questions: [
        {
          id: 'q5',
          type: 'qcm',
          enonce: 'Le groupe -OH est caractéristique :',
          points: 1,
          difficulte: 'facile',
          reponses: [
            { texte: 'Des alcools', correcte: true },
            { texte: 'Des cétones', correcte: false },
            { texte: 'Des aldéhydes', correcte: false }
          ]
        },
        {
          id: 'q6',
          type: 'qcu',
          enonce: 'Le benzène est :',
          points: 1,
          difficulte: 'moyen',
          reponses: [
            { texte: 'Un hydrocarbure aliphatique', correcte: false },
            { texte: 'Un hydrocarbure aromatique', correcte: true }
          ]
        }
      ],
      dateCreation: new Date(),
      auteur: 'Pr. Ba',
      statut: 'publie'
    }
  ];

  return of(exemples);
}

}
