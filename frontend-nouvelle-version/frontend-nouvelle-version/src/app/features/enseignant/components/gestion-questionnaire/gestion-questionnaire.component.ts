import { Component, OnInit } from '@angular/core';
import { AngularEditorConfig } from '@kolkov/angular-editor';
import { QuestionnaireService, Questionnaire, Question, ParametresGeneration, Chapitre } from '../../../../services/questionnaire.service';

@Component({
  selector: 'app-gestion-questionnaire',
  templateUrl: './gestion-questionnaire.component.html',
  styleUrls: ['./gestion-questionnaire.component.css']
})
export class GestionQuestionnaireComponent implements OnInit {

  // Mode actuel
  modeCreation: 'manuel' | 'automatique' = 'manuel';

  matieres: string[] = ['Mathématiques', 'Physique', 'Chimie', 'Biologie', 'Français', 'Histoire', 'Géographie'];

  // Mode manuel
  questionnaire: Questionnaire = {
    titre: '',
    matiere: '',
    chapitre: '',  // Remplace niveau par chapitre ici
    duree: undefined,
    description: '',
    questions: [],
    dateCreation: new Date(),
    auteur: 'Enseignant'
  };

  // Mode automatique
  parametresGeneration: ParametresGeneration = {
    titre: '',
    matiere: '',
    nombreQuestions: 10,
    duree: undefined,
    chapitres: [],  // Ici on a bien chapitres (tableau)
    typesQuestions: {
      qcm: true,
      qcu: true,
      vraiFaux: true,
      texteLibre: false
    },
    instructions: ''
  };

  chapitresDisponibles: Chapitre[] = [];
  generationEnCours: boolean = false;
  questionnaireGenere: Questionnaire | null = null;

  // Éditeur
  editorConfig: AngularEditorConfig = {
    editable: true,
    spellcheck: true,
    height: '150px',
    placeholder: 'Entrez votre texte ici...',
    enableToolbar: true,
    showToolbar: true,
    fonts: [
      {class: 'arial', name: 'Arial'},
      {class: 'times-new-roman', name: 'Times New Roman'},
      {class: 'calibri', name: 'Calibri'}
    ],
    customClasses: [
      { name: 'quote', class: 'quote' },
      { name: 'redText', class: 'redText' }
    ],
    sanitize: true,
    toolbarPosition: 'top'
  };

  constructor(private questionnaireService: QuestionnaireService) {}

  ngOnInit(): void {
    // Rien à faire au chargement par défaut
  }

  // 🔄 Changer de mode (manuel <-> automatique)
  toggleMode(): void {
    this.modeCreation = this.modeCreation === 'manuel' ? 'automatique' : 'manuel';
    if (this.modeCreation === 'automatique') {
      this.chargerChapitresDisponibles();
    }
  }

  // ===== MANUEL =====

  ajouterQuestion(): void {
    this.questionnaire.questions.push({
      type: 'qcm',
      enonce: '',
      points: 1,
      difficulte: 'moyen',
      reponses: [{ texte: '', correcte: false }, { texte: '', correcte: false }],
      explication: ''
    });
  }

  supprimerQuestion(index: number): void {
    if (confirm('Supprimer cette question ?')) {
      this.questionnaire.questions.splice(index, 1);
    }
  }

  changerTypeQuestion(i: number): void {
    const q = this.questionnaire.questions[i];
    if (q.type === 'qcm' || q.type === 'qcu') {
      q.reponses = [{ texte: '', correcte: false }, { texte: '', correcte: false }];
      q.reponseVraiFaux = undefined;
    } else {
      q.reponses = [];
      q.reponseVraiFaux = undefined;
    }
  }

  ajouterReponse(i: number): void {
    this.questionnaire.questions[i].reponses.push({ texte: '', correcte: false });
  }

  supprimerReponse(i: number, j: number): void {
    const q = this.questionnaire.questions[i];
    if (q.reponses.length > 2) {
      q.reponses.splice(j, 1);
    } else {
      alert('Min. 2 réponses.');
    }
  }

  marquerReponseCorrecte(i: number, j: number, type: 'unique' | 'multiple'): void {
    const q = this.questionnaire.questions[i];
    if (type === 'unique') {
      q.reponses.forEach((r, idx) => r.correcte = idx === j);
    } else {
      q.reponses[j].correcte = !q.reponses[j].correcte;
    }
  }

  questionnaireValide(): boolean {
    return !!(
      this.questionnaire.titre &&
      this.questionnaire.matiere &&
      this.questionnaire.chapitre &&
      this.questionnaire.questions.length > 0 &&
      this.questionnaire.questions.every(q => this.questionValide(q))
    );
  }

  questionValide(q: Question): boolean {
    if (!q.enonce || !q.points || q.points <= 0) return false;
    switch (q.type) {
      case 'qcm':
      case 'qcu':
        return q.reponses.length >= 2 && q.reponses.every(r => r.texte.trim() !== '') && q.reponses.some(r => r.correcte);
      case 'vrai_faux':
        return q.reponseVraiFaux !== undefined;
      case 'texte_libre':
        return true;
      default:
        return false;
    }
  }

  sauvegarderQuestionnaire(): void {
    const validation = this.questionnaireService.validerQuestionnaire(this.questionnaire);
    if (validation.valide) {
      this.questionnaireService.sauvegarderQuestionnaire(this.questionnaire).subscribe({
        next: () => {
          alert('Questionnaire sauvegardé !');
          this.reinitialiserQuestionnaire();
        },
        error: () => {
          // Sauvegarde locale en cas d'erreur réseau
          const data = JSON.parse(localStorage.getItem('questionnaires') || '[]');
          data.push({ ...this.questionnaire, id: Date.now().toString(), dateCreation: new Date() });
          localStorage.setItem('questionnaires', JSON.stringify(data));
          alert('Sauvegardé localement.');
          this.reinitialiserQuestionnaire();
        }
      });
    } else {
      alert('Erreurs:\n' + validation.erreurs.join('\n'));
    }
  }

  reinitialiserQuestionnaire(): void {
    this.questionnaire = {
      titre: '',
      matiere: '',
      chapitre: '',
      duree: undefined,
      description: '',
      questions: [],
      dateCreation: new Date(),
      auteur: 'Enseignant'
    };
  }

  // ===== AUTOMATIQUE =====

  chargerChapitresDisponibles(matiere?: string): void {
    this.questionnaireService.getChapitres(matiere).subscribe({
      next: (chapitres) => this.chapitresDisponibles = chapitres,
      error: () => {
        this.chapitresDisponibles = [];
      }
    });
  }

  onMatiereChangeManuel(): void {
    // Recharger les chapitres disponibles pour le mode manuel
    this.chargerChapitresDisponibles(this.questionnaire.matiere);
    this.questionnaire.chapitre = ''; // reset chapitre sélectionné
  }

  toggleChapitre(id: string): void {
    const idx = this.parametresGeneration.chapitres.indexOf(id);
    if (idx > -1) {
      this.parametresGeneration.chapitres.splice(idx, 1);
    } else {
      this.parametresGeneration.chapitres.push(id);
    }
  }

  parametresGenerationValides(): boolean {
    return !!(
      this.parametresGeneration.titre &&
      this.parametresGeneration.matiere &&
      this.parametresGeneration.chapitres.length > 0 &&  // plus de niveau, c'est chapitres maintenant
      this.parametresGeneration.nombreQuestions > 0
    );
  }

  genererQuestionnaire(): void {
    if (!this.parametresGenerationValides()) {
      alert('Remplir tous les paramètres.');
      return;
    }
    this.generationEnCours = true;
    this.questionnaireService.genererQuestionnaireAutomatique(this.parametresGeneration).subscribe({
      next: (q) => {
        this.questionnaireGenere = q;
        this.generationEnCours = false;
      },
      error: () => {
        alert('Erreur génération.');
        this.generationEnCours = false;
      }
    });
  }

  utiliserQuestionnaireGenere(): void {
    if (this.questionnaireGenere) {
      this.questionnaire = { ...this.questionnaireGenere };
      this.modeCreation = 'manuel';
      this.questionnaireGenere = null;
    }
  }
}
