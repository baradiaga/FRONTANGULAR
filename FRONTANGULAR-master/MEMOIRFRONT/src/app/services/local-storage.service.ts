import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Questionnaire } from './questionnaire.service';

@Injectable({
  providedIn: 'root'
})
export class LocalStorageService {

  private readonly QUESTIONNAIRES_KEY = 'questionnaires';
  private readonly REPONSES_KEY = 'reponses_questionnaires';

  constructor() { }

  // ===== GESTION DES QUESTIONNAIRES =====

  /**
   * Sauvegarde un questionnaire en local
   */
  sauvegarderQuestionnaire(questionnaire: Questionnaire): Observable<Questionnaire> {
    try {
      const questionnaires = this.getQuestionnairesFromStorage();
      
      // Générer un ID si pas présent
      if (!questionnaire.id) {
        questionnaire.id = this.generateId();
      }
      
      // Ajouter ou mettre à jour
      const index = questionnaires.findIndex(q => q.id === questionnaire.id);
      if (index >= 0) {
        questionnaires[index] = { ...questionnaire,  };
      } else {
        questionnaires.push({ ...questionnaire, dateCreation: new Date() });
      }
      
      localStorage.setItem(this.QUESTIONNAIRES_KEY, JSON.stringify(questionnaires));
      return of(questionnaire);
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
      throw error;
    }
  }

  /**
   * Récupère tous les questionnaires stockés localement
   */
  getQuestionnaires(): Observable<Questionnaire[]> {
    try {
      const questionnaires = this.getQuestionnairesFromStorage();
      return of(questionnaires);
    } catch (error) {
      console.error('Erreur lors de la récupération:', error);
      return of([]);
    }
  }

  /**
   * Récupère les questionnaires par matière
   */
  getQuestionnairesByMatiere(matiere: string): Observable<Questionnaire[]> {
    try {
      const questionnaires = this.getQuestionnairesFromStorage();
      const filteredQuestionnaires = questionnaires.filter(q => 
        q.matiere.toLowerCase() === matiere.toLowerCase()
      );
      return of(filteredQuestionnaires);
    } catch (error) {
      console.error('Erreur lors de la récupération par matière:', error);
      return of([]);
    }
  }

  /**
   * Récupère un questionnaire par son ID
   */
  getQuestionnaire(id: string): Observable<Questionnaire | null> {
    try {
      const questionnaires = this.getQuestionnairesFromStorage();
      const questionnaire = questionnaires.find(q => q.id === id);
      return of(questionnaire || null);
    } catch (error) {
      console.error('Erreur lors de la récupération du questionnaire:', error);
      return of(null);
    }
  }

  /**
   * Supprime un questionnaire
   */
  supprimerQuestionnaire(id: string): Observable<boolean> {
    try {
      const questionnaires = this.getQuestionnairesFromStorage();
      const index = questionnaires.findIndex(q => q.id === id);
      
      if (index >= 0) {
        questionnaires.splice(index, 1);
        localStorage.setItem(this.QUESTIONNAIRES_KEY, JSON.stringify(questionnaires));
        return of(true);
      }
      
      return of(false);
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      return of(false);
    }
  }

  // ===== GESTION DES RÉPONSES =====

  /**
   * Sauvegarde les réponses d'un étudiant pour un questionnaire
   */
  sauvegarderReponses(questionnaireId: string, reponses: any[], etudiantId?: string): Observable<boolean> {
    try {
      const reponsesData = this.getReponsesFromStorage();
      const key = `${questionnaireId}_${etudiantId || 'anonymous'}_${Date.now()}`;
      
      reponsesData[key] = {
        questionnaireId,
        etudiantId: etudiantId || 'anonymous',
        reponses,
        dateReponse: new Date(),
        score: null // Sera calculé lors de la correction
      };
      
      localStorage.setItem(this.REPONSES_KEY, JSON.stringify(reponsesData));
      return of(true);
    } catch (error) {
      console.error('Erreur lors de la sauvegarde des réponses:', error);
      return of(false);
    }
  }

  /**
   * Récupère les réponses d'un étudiant pour un questionnaire
   */
  getReponses(questionnaireId: string, etudiantId?: string): Observable<any[]> {
    try {
      const reponsesData = this.getReponsesFromStorage();
      const reponses = Object.values(reponsesData).filter((r: any) => 
        r.questionnaireId === questionnaireId && 
        r.etudiantId === (etudiantId || 'anonymous')
      );
      return of(reponses);
    } catch (error) {
      console.error('Erreur lors de la récupération des réponses:', error);
      return of([]);
    }
  }

  // ===== MÉTHODES UTILITAIRES =====

  /**
   * Récupère les questionnaires depuis le localStorage
   */
  private getQuestionnairesFromStorage(): Questionnaire[] {
    try {
      const data = localStorage.getItem(this.QUESTIONNAIRES_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Erreur lors de la lecture du localStorage:', error);
      return [];
    }
  }

  /**
   * Récupère les réponses depuis le localStorage
   */
  private getReponsesFromStorage(): any {
    try {
      const data = localStorage.getItem(this.REPONSES_KEY);
      return data ? JSON.parse(data) : {};
    } catch (error) {
      console.error('Erreur lors de la lecture des réponses:', error);
      return {};
    }
  }

  /**
   * Génère un ID unique
   */
  private generateId(): string {
    return `qst_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Vide le cache local (utile pour les tests)
   */
  clearStorage(): Observable<boolean> {
    try {
      localStorage.removeItem(this.QUESTIONNAIRES_KEY);
      localStorage.removeItem(this.REPONSES_KEY);
      return of(true);
    } catch (error) {
      console.error('Erreur lors du nettoyage:', error);
      return of(false);
    }
  }

  /**
   * Exporte toutes les données en JSON
   */
  exportData(): Observable<string> {
    try {
      const questionnaires = this.getQuestionnairesFromStorage();
      const reponses = this.getReponsesFromStorage();
      
      const data = {
        questionnaires,
        reponses,
        exportDate: new Date(),
        version: '1.0'
      };
      
      return of(JSON.stringify(data, null, 2));
    } catch (error) {
      console.error('Erreur lors de l\'export:', error);
      return of('{}');
    }
  }

  /**
   * Importe des données depuis un JSON
   */
  importData(jsonData: string): Observable<boolean> {
    try {
      const data = JSON.parse(jsonData);
      
      if (data.questionnaires) {
        localStorage.setItem(this.QUESTIONNAIRES_KEY, JSON.stringify(data.questionnaires));
      }
      
      if (data.reponses) {
        localStorage.setItem(this.REPONSES_KEY, JSON.stringify(data.reponses));
      }
      
      return of(true);
    } catch (error) {
      console.error('Erreur lors de l\'import:', error);
      return of(false);
    }
  }

  /**
   * Obtient des statistiques sur le stockage local
   */
  getStorageStats(): Observable<any> {
    try {
      const questionnaires = this.getQuestionnairesFromStorage();
      const reponses = this.getReponsesFromStorage();
      
      const stats = {
        nombreQuestionnaires: questionnaires.length,
        nombreReponses: Object.keys(reponses).length,
        matieres: [...new Set(questionnaires.map(q => q.matiere))],
        tailleStockage: this.calculateStorageSize(),
        derniereModification: this.getLastModificationDate(questionnaires)
      };
      
      return of(stats);
    } catch (error) {
      console.error('Erreur lors du calcul des statistiques:', error);
      return of({});
    }
  }

  /**
   * Calcule la taille approximative du stockage utilisé
   */
  private calculateStorageSize(): string {
    try {
      const questionnairesSize = localStorage.getItem(this.QUESTIONNAIRES_KEY)?.length || 0;
      const reponsesSize = localStorage.getItem(this.REPONSES_KEY)?.length || 0;
      const totalSize = questionnairesSize + reponsesSize;
      
      if (totalSize < 1024) return `${totalSize} octets`;
      if (totalSize < 1024 * 1024) return `${(totalSize / 1024).toFixed(2)} Ko`;
      return `${(totalSize / (1024 * 1024)).toFixed(2)} Mo`;
    } catch (error) {
      return 'Erreur de calcul';
    }
  }

  /**
   * Obtient la date de dernière modification
   */
  private getLastModificationDate(questionnaires: Questionnaire[]): Date | null {
    try {
      if (questionnaires.length === 0) return null;
      
      const dates = questionnaires.map(q => 
        new Date((q as any).dateModification || q.dateCreation)
      );
      
      return new Date(Math.max(...dates.map(d => d.getTime())));
    } catch (error) {
      return null;
    }
  }
}

