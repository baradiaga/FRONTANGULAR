import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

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
  contenuSource?: string; // Texte source pour la génération
  fichierSource?: File; // Fichier source (PDF, Word, etc.)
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

  private apiUrl = 'http://localhost:5000/api'; // URL de votre backend
  private httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json'
    })
  };

  constructor(private http: HttpClient) { }

  // ===== MÉTHODES POUR LA GESTION DES QUESTIONNAIRES =====

  /**
   * Récupère tous les questionnaires
   */
  getQuestionnaires(): Observable<Questionnaire[]> {
    return this.http.get<Questionnaire[]>(`${this.apiUrl}/questionnaires`)
      .pipe(
        catchError(this.handleError<Questionnaire[]>('getQuestionnaires', []))
      );
  }

  /**
   * Récupère un questionnaire par son ID
   */
  getQuestionnaire(id: string): Observable<Questionnaire> {
    return this.http.get<Questionnaire>(`${this.apiUrl}/questionnaires/${id}`)
      .pipe(
        catchError(this.handleError<Questionnaire>('getQuestionnaire'))
      );
  }

  /**
   * Sauvegarde un questionnaire
   */
  sauvegarderQuestionnaire(questionnaire: Questionnaire): Observable<Questionnaire> {
    if (questionnaire.id) {
      return this.updateQuestionnaire(questionnaire);
    } else {
      return this.createQuestionnaire(questionnaire);
    }
  }

  /**
   * Crée un nouveau questionnaire
   */
  private createQuestionnaire(questionnaire: Questionnaire): Observable<Questionnaire> {
    return this.http.post<Questionnaire>(`${this.apiUrl}/questionnaires`, questionnaire, this.httpOptions)
      .pipe(
        catchError(this.handleError<Questionnaire>('createQuestionnaire'))
      );
  }

  /**
   * Met à jour un questionnaire existant
   */
  private updateQuestionnaire(questionnaire: Questionnaire): Observable<Questionnaire> {
    return this.http.put<Questionnaire>(`${this.apiUrl}/questionnaires/${questionnaire.id}`, questionnaire, this.httpOptions)
      .pipe(
        catchError(this.handleError<Questionnaire>('updateQuestionnaire'))
      );
  }

  /**
   * Supprime un questionnaire
   */
  supprimerQuestionnaire(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/questionnaires/${id}`, this.httpOptions)
      .pipe(
        catchError(this.handleError<any>('supprimerQuestionnaire'))
      );
  }

  // ===== MÉTHODES POUR LA GÉNÉRATION AUTOMATIQUE =====

  /**
   * Génère automatiquement un questionnaire basé sur les paramètres fournis
   */
  genererQuestionnaireAutomatique(parametres: ParametresGeneration): Observable<Questionnaire> {
    return this.http.post<Questionnaire>(`${this.apiUrl}/questionnaires/generer`, parametres, this.httpOptions)
      .pipe(
        map(response => {
          // Traitement de la réponse si nécessaire
          return response;
        }),
        catchError(this.handleError<Questionnaire>('genererQuestionnaireAutomatique'))
      );
  }

  /**
   * Génère des questions à partir d'un texte source
   */
  genererQuestionsDepuisTexte(texte: string, parametres: Partial<ParametresGeneration>): Observable<Question[]> {
    const payload = {
      texte: texte,
      ...parametres
    };

    return this.http.post<Question[]>(`${this.apiUrl}/questions/generer-depuis-texte`, payload, this.httpOptions)
      .pipe(
        catchError(this.handleError<Question[]>('genererQuestionsDepuisTexte', []))
      );
  }

  /**
   * Génère des questions à partir d'un fichier (PDF, Word, etc.)
   */
  genererQuestionsDepuisFichier(fichier: File, parametres: Partial<ParametresGeneration>): Observable<Question[]> {
    const formData = new FormData();
    formData.append('fichier', fichier);
    formData.append('parametres', JSON.stringify(parametres));

    return this.http.post<Question[]>(`${this.apiUrl}/questions/generer-depuis-fichier`, formData)
      .pipe(
        catchError(this.handleError<Question[]>('genererQuestionsDepuisFichier', []))
      );
  }

  /**
   * Améliore une question existante avec l'IA
   */
  ameliorerQuestion(question: Question): Observable<Question> {
    return this.http.post<Question>(`${this.apiUrl}/questions/ameliorer`, question, this.httpOptions)
      .pipe(
        catchError(this.handleError<Question>('ameliorerQuestion'))
      );
  }

  /**
   * Génère des distracteurs (mauvaises réponses) pour une question QCM/QCU
   */
  genererDistracteurs(question: Question, nombreDistracteurs: number = 3): Observable<string[]> {
    const payload = {
      question: question,
      nombreDistracteurs: nombreDistracteurs
    };

    return this.http.post<string[]>(`${this.apiUrl}/questions/generer-distracteurs`, payload, this.httpOptions)
      .pipe(
        catchError(this.handleError<string[]>('genererDistracteurs', []))
      );
  }

  // ===== MÉTHODES POUR LA GESTION DES CHAPITRES =====

  /**
   * Récupère les chapitres disponibles pour une matière et un niveau
   */
  getChapitres(matiere?: string, niveau?: string): Observable<Chapitre[]> {
    let url = `${this.apiUrl}/chapitres`;
    const params = [];
    
    if (matiere) params.push(`matiere=${encodeURIComponent(matiere)}`);
    if (niveau) params.push(`niveau=${encodeURIComponent(niveau)}`);
    
    if (params.length > 0) {
      url += '?' + params.join('&');
    }

    return this.http.get<Chapitre[]>(url)
      .pipe(
        catchError(this.handleError<Chapitre[]>('getChapitres', []))
      );
  }

  /**
   * Récupère le contenu d'un chapitre spécifique
   */
  getContenuChapitre(chapitreId: string): Observable<string> {
    return this.http.get<{contenu: string}>(`${this.apiUrl}/chapitres/${chapitreId}/contenu`)
      .pipe(
        map(response => response.contenu),
        catchError(this.handleError<string>('getContenuChapitre', ''))
      );
  }

  // ===== MÉTHODES UTILITAIRES =====

  /**
   * Valide un questionnaire
   */
  validerQuestionnaire(questionnaire: Questionnaire): { valide: boolean; erreurs: string[] } {
    const erreurs: string[] = [];

    if (!questionnaire.titre || questionnaire.titre.trim() === '') {
      erreurs.push('Le titre du questionnaire est obligatoire');
    }

    if (!questionnaire.matiere || questionnaire.matiere.trim() === '') {
      erreurs.push('La matière est obligatoire');
    }

    if (!questionnaire.chapitre || questionnaire.chapitre.trim() === '') {
      erreurs.push('Le niveau est obligatoire');
    }

    if (!questionnaire.questions || questionnaire.questions.length === 0) {
      erreurs.push('Le questionnaire doit contenir au moins une question');
    }

    questionnaire.questions.forEach((question, index) => {
      const erreurQuestion = this.validerQuestion(question);
      if (!erreurQuestion.valide) {
        erreurs.push(`Question ${index + 1}: ${erreurQuestion.erreurs.join(', ')}`);
      }
    });

    return {
      valide: erreurs.length === 0,
      erreurs: erreurs
    };
  }

  /**
   * Valide une question
   */
  validerQuestion(question: Question): { valide: boolean; erreurs: string[] } {
    const erreurs: string[] = [];

    if (!question.enonce || question.enonce.trim() === '') {
      erreurs.push('L\'énoncé de la question est obligatoire');
    }

    if (!question.points || question.points <= 0) {
      erreurs.push('Le nombre de points doit être supérieur à 0');
    }

    switch (question.type) {
      case 'qcm':
      case 'qcu':
        if (!question.reponses || question.reponses.length < 2) {
          erreurs.push('Une question QCM/QCU doit avoir au moins 2 réponses');
        }
        
        if (question.reponses && !question.reponses.some(r => r.correcte)) {
          erreurs.push('Au moins une réponse doit être marquée comme correcte');
        }

        if (question.reponses && question.reponses.some(r => !r.texte || r.texte.trim() === '')) {
          erreurs.push('Toutes les réponses doivent avoir un texte');
        }

        if (question.type === 'qcu' && question.reponses && question.reponses.filter(r => r.correcte).length > 1) {
          erreurs.push('Une question QCU ne peut avoir qu\'une seule réponse correcte');
        }
        break;

      case 'vrai_faux':
        if (question.reponseVraiFaux === undefined) {
          erreurs.push('La réponse Vrai/Faux doit être définie');
        }
        break;

      case 'texte_libre':
        // Pas de validation spécifique pour les questions à texte libre
        break;
    }

    return {
      valide: erreurs.length === 0,
      erreurs: erreurs
    };
  }

  /**
   * Calcule le score total d'un questionnaire
   */
  calculerScoreTotal(questionnaire: Questionnaire): number {
    return questionnaire.questions.reduce((total, question) => total + (question.points || 0), 0);
  }

  /**
   * Exporte un questionnaire au format JSON
   */
  exporterQuestionnaire(questionnaire: Questionnaire): string {
    return JSON.stringify(questionnaire, null, 2);
  }

  /**
   * Importe un questionnaire depuis un JSON
   */
  importerQuestionnaire(jsonString: string): Questionnaire | null {
    try {
      const questionnaire = JSON.parse(jsonString);
      const validation = this.validerQuestionnaire(questionnaire);
      
      if (validation.valide) {
        return questionnaire;
      } else {
        console.error('Questionnaire invalide:', validation.erreurs);
        return null;
      }
    } catch (error) {
      console.error('Erreur lors de l\'importation:', error);
      return null;
    }
  }

  // ===== SIMULATION POUR LE DÉVELOPPEMENT =====

  /**
   * Simulation de génération automatique (à remplacer par un vrai service)
   */
  simulerGenerationAutomatique(parametres: ParametresGeneration): Observable<Questionnaire> {
    return new Observable(observer => {
      // Simulation d'un délai de traitement
      setTimeout(() => {
        const questionsGenerees: Question[] = [];
        const typesDisponibles = [];
        
        if (parametres.typesQuestions.qcm) typesDisponibles.push('qcm');
        if (parametres.typesQuestions.qcu) typesDisponibles.push('qcu');
        if (parametres.typesQuestions.vraiFaux) typesDisponibles.push('vrai_faux');
        if (parametres.typesQuestions.texteLibre) typesDisponibles.push('texte_libre');

        for (let i = 0; i < parametres.nombreQuestions; i++) {
          const typeAleatoire = typesDisponibles[Math.floor(Math.random() * typesDisponibles.length)] as Question['type'];
          
          const question: Question = {
            id: `q_${Date.now()}_${i}`,
            type: typeAleatoire,
            enonce: `Question générée automatiquement ${i + 1} sur ${parametres.matiere} - ${parametres.chapitres}`,
            points: Math.floor(Math.random() * 3) + 1,
            difficulte: ['facile', 'moyen', 'difficile'][Math.floor(Math.random() * 3)] as Question['difficulte'],
            reponses: [],
            explication: `Explication générée pour la question ${i + 1}`,
            chapitre: parametres.chapitres[Math.floor(Math.random() * parametres.chapitres.length)]
          };

          // Générer les réponses selon le type
          if (typeAleatoire === 'qcm' || typeAleatoire === 'qcu') {
            const nombreReponses = Math.floor(Math.random() * 3) + 3; // 3 à 5 réponses
            for (let j = 0; j < nombreReponses; j++) {
              question.reponses.push({
                texte: `Réponse ${j + 1} pour la question ${i + 1}`,
                correcte: j === 0 // La première réponse est correcte pour la simulation
              });
            }
          } else if (typeAleatoire === 'vrai_faux') {
            question.reponseVraiFaux = Math.random() > 0.5;
          }

          questionsGenerees.push(question);
        }

        const questionnaireGenere: Questionnaire = {
          id: `qst_${Date.now()}`,
          titre: parametres.titre,
          matiere: parametres.matiere,
          chapitre: parametres.chapitres[0],
          duree: parametres.duree,
          description: `Questionnaire généré automatiquement avec ${parametres.nombreQuestions} questions`,
          questions: questionsGenerees,
          dateCreation: new Date(),
          auteur: 'Système (Génération automatique)',
          statut: 'brouillon'
        };

        observer.next(questionnaireGenere);
        observer.complete();
      }, 2000); // Simulation de 2 secondes de traitement
    });
  }

  /**
   * Gestion des erreurs HTTP
   */
  private handleError<T>(operation = 'operation', result?: T) {
    return (error: any): Observable<T> => {
      console.error(`${operation} failed:`, error);
      
      // Vous pouvez ajouter ici une notification à l'utilisateur
      // this.notificationService.showError(`Erreur lors de ${operation}`);
      
      // Retourner un résultat par défaut pour que l'application continue de fonctionner
      return of(result as T);
    };
  }
}

