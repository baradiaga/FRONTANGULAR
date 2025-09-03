import { Component, OnInit, OnDestroy } from '@angular/core';
import { LocalStorageService } from '../../../../services/local-storage.service';
import { Questionnaire, Question } from '../../../../services/questionnaire.service';

interface ReponseEtudiant {
  questionId: string;
  reponse: any;
  type: 'qcm' | 'qcu' | 'vrai_faux' | 'texte_libre';
}

@Component({
  selector: 'app-testdeconnaissance',
  templateUrl: './testdeconnaissance.component.html',
  styleUrls: ['./testdeconnaissance.component.css']
})
export class TestdeconnaissanceComponent implements OnInit, OnDestroy {

  // Données
  matieres: string[] = ['Mathématiques', 'Physique', 'Chimie'];
  matiereSelectionnee: string = '';
  questionnairesDisponibles: Questionnaire[] = [];
  questionnaireSelectionne: Questionnaire | null = null;
  
  // État du test
  testEnCours: boolean = false;
  testTermine: boolean = false;
  questionActuelle: number = 0;
  reponsesEtudiant: ReponseEtudiant[] = [];
  tempsRestant: number = 0;
  intervalTimer: any;
  
  // Résultats
  score: number = 0;
  scoreTotal: number = 0;
  pourcentage: number = 0;
  
  // UI
  chargementEnCours: boolean = false;
  messageErreur: string = '';

  constructor(private localStorageService: LocalStorageService) {}

  ngOnInit(): void {
    this.chargerMatieres();
  }

  ngOnDestroy(): void {
    if (this.intervalTimer) {
      clearInterval(this.intervalTimer);
    }
  }

  // ===== SÉLECTION DE MATIÈRE =====

  chargerMatieres(): void {
    this.localStorageService.getQuestionnaires().subscribe(questionnaires => {
      const matieresUniques = [...new Set(questionnaires.map(q => q.matiere))];
      if (matieresUniques.length > 0) {
        this.matieres = matieresUniques;
      }
    });
  }

  onMatiereChange(): void {
    if (this.matiereSelectionnee) {
      this.chargerQuestionnaires();
    } else {
      this.questionnairesDisponibles = [];
      this.questionnaireSelectionne = null;
    }
  }

  chargerQuestionnaires(): void {
    this.chargementEnCours = true;
    this.messageErreur = '';
    
    this.localStorageService.getQuestionnairesByMatiere(this.matiereSelectionnee).subscribe({
      next: (questionnaires) => {
        this.questionnairesDisponibles = questionnaires.filter(q => q.statut === 'publie');
        this.chargementEnCours = false;
        
        if (this.questionnairesDisponibles.length === 0) {
          this.messageErreur = `Aucun questionnaire disponible pour ${this.matiereSelectionnee}`;
        }
      },
      error: () => {
        this.chargementEnCours = false;
        this.messageErreur = 'Erreur lors du chargement des questionnaires';
      }
    });
  }

  // ===== DÉMARRAGE DU TEST =====

  selectionnerQuestionnaire(questionnaire: Questionnaire): void {
    this.questionnaireSelectionne = questionnaire;
    this.reinitialiserTest();
  }

  demarrerTest(): void {
    if (!this.questionnaireSelectionne) return;
    
    this.testEnCours = true;
    this.testTermine = false;
    this.questionActuelle = 0;
    this.reponsesEtudiant = [];
    
    this.questionnaireSelectionne.questions.forEach(question => {
      this.reponsesEtudiant.push({
        questionId: question.id || '',
        reponse: this.getReponseVide(question.type),
        type: question.type
      });
    });
    
    if (this.questionnaireSelectionne.duree) {
      this.tempsRestant = this.questionnaireSelectionne.duree * 60;
      this.demarrerTimer();
    }
  }

  private getReponseVide(type: Question['type']): any {
    switch (type) {
      case 'qcm':
        return [];
      case 'qcu':
      case 'vrai_faux':
        return null;
      case 'texte_libre':
        return '';
      default:
        return null;
    }
  }

  // ===== NAVIGATION DANS LE TEST =====

  questionSuivante(): void {
    if (this.questionnaireSelectionne && this.questionActuelle < this.questionnaireSelectionne.questions.length - 1) {
      this.questionActuelle++;
    }
  }

  questionPrecedente(): void {
    if (this.questionActuelle > 0) {
      this.questionActuelle--;
    }
  }

  allerALaQuestion(index: number): void {
    this.questionActuelle = index;
  }

  // ===== GESTION DES RÉPONSES =====

  onReponseChange(reponse: any): void {
    if (this.reponsesEtudiant[this.questionActuelle]) {
      this.reponsesEtudiant[this.questionActuelle].reponse = reponse;
    }
  }

  onReponseQCMChange(indexReponse: number, checked: boolean): void {
    const reponseActuelle = this.reponsesEtudiant[this.questionActuelle];
    if (!Array.isArray(reponseActuelle.reponse)) {
      reponseActuelle.reponse = [];
    }
    
    if (checked) {
      if (!reponseActuelle.reponse.includes(indexReponse)) {
        reponseActuelle.reponse.push(indexReponse);
      }
    } else {
      const index = reponseActuelle.reponse.indexOf(indexReponse);
      if (index > -1) {
        reponseActuelle.reponse.splice(index, 1);
      }
    }
  }

  onReponseQCUChange(indexReponse: number): void {
    this.reponsesEtudiant[this.questionActuelle].reponse = indexReponse;
  }

  // ===== FINALISATION DU TEST =====

  terminerTest(): void {
    if (confirm('Êtes-vous sûr de vouloir terminer le test ?')) {
      this.testEnCours = false;
      this.testTermine = true;
      
      if (this.intervalTimer) {
        clearInterval(this.intervalTimer);
      }
      
      this.calculerScore();
      this.sauvegarderReponses();
    }
  }

  private calculerScore(): void {
    this.score = 0;
    this.scoreTotal = 0;
    
    if (!this.questionnaireSelectionne) return;

    this.questionnaireSelectionne.questions.forEach((question, index) => {
      this.scoreTotal += question.points;
      
      const reponseEtudiant = this.reponsesEtudiant[index];
      if (this.verifierReponse(question, reponseEtudiant.reponse)) {
        this.score += question.points;
      }
    });
    
    this.pourcentage = this.scoreTotal > 0 ? Math.round((this.score / this.scoreTotal) * 100) : 0;
  }

  private verifierReponse(question: Question, reponseEtudiant: any): boolean {
    switch (question.type) {
      case 'qcm':
        const reponsesCorrectes = question.reponses
          .map((r, i) => r.correcte ? i : -1)
          .filter(i => i !== -1);
        
        if (!Array.isArray(reponseEtudiant)) return false;
        
        return reponsesCorrectes.length === reponseEtudiant.length &&
               reponsesCorrectes.every(i => reponseEtudiant.includes(i));
               
      case 'qcu':
        const reponseCorrecte = question.reponses.findIndex(r => r.correcte);
        return reponseEtudiant === reponseCorrecte;
        
      case 'vrai_faux':
        return reponseEtudiant === question.reponseVraiFaux;
        
      case 'texte_libre':
        return false;
        
      default:
        return false;
    }
  }

  private sauvegarderReponses(): void {
    if (this.questionnaireSelectionne) {
      this.localStorageService.sauvegarderReponses(
        this.questionnaireSelectionne.id!,
        this.reponsesEtudiant
      ).subscribe();
    }
  }

  // ===== TIMER =====

  private demarrerTimer(): void {
    this.intervalTimer = setInterval(() => {
      this.tempsRestant--;
      
      if (this.tempsRestant <= 0) {
        this.terminerTest();
      }
    }, 1000);
  }

  getTempsFormate(): string {
    const minutes = Math.floor(this.tempsRestant / 60);
    const secondes = this.tempsRestant % 60;
    return `${minutes.toString().padStart(2, '0')}:${secondes.toString().padStart(2, '0')}`;
  }

  // ===== UTILITAIRES =====

  reinitialiserTest(): void {
    this.testEnCours = false;
    this.testTermine = false;
    this.questionActuelle = 0;
    this.reponsesEtudiant = [];
    this.score = 0;
    this.scoreTotal = 0;
    this.pourcentage = 0;
    
    if (this.intervalTimer) {
      clearInterval(this.intervalTimer);
    }
  }

  recommencerTest(): void {
    this.reinitialiserTest();
    this.demarrerTest();
  }

  retourSelection(): void {
    this.questionnaireSelectionne = null;
    this.reinitialiserTest();
  }

  getProgressionPourcentage(): number {
    if (!this.questionnaireSelectionne) return 0;
    return Math.round(((this.questionActuelle + 1) / this.questionnaireSelectionne.questions.length) * 100);
  }

  isReponseSelectionnee(questionIndex: number, reponseIndex: number): boolean {
    const reponse = this.reponsesEtudiant[questionIndex]?.reponse;
    
    if (Array.isArray(reponse)) {
      return reponse.includes(reponseIndex);
    }
    
    return reponse === reponseIndex;
  }

  getNombreQuestionsRepondues(): number {
    return this.reponsesEtudiant.filter(r => {
      if (Array.isArray(r.reponse)) {
        return r.reponse.length > 0;
      }
      return r.reponse !== null && r.reponse !== '';
    }).length;
  }

  // méthode utilitaire pour le template
  isArray(val: any): boolean {
    return Array.isArray(val);
  }
}
