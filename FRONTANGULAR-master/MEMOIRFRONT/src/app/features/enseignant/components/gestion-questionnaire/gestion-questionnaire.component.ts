import { Component, OnInit } from '@angular/core';
import { AngularEditorConfig } from '@kolkov/angular-editor';
import { QuestionnaireService, Questionnaire, Question, ParametresGeneration, Chapitre, Reponse } from '../../../../services/questionnaire.service';
import { BanqueQuestionService } from '../../../../services/BanqueQuestionService';

interface ErreurQuestionnaire {
  questionIndex: number; // -1 pour erreur globale
  message: string;
}

@Component({
  selector: 'app-gestion-questionnaire',
  templateUrl: './gestion-questionnaire.component.html',
  styleUrls: ['./gestion-questionnaire.component.css']
})
export class GestionQuestionnaireComponent implements OnInit {

  modeCreation: 'manuel' | 'automatique' = 'manuel';
  matieres: string[] = ['Mathématiques', 'Physique', 'Chimie'];

  // Tous les chapitres disponibles
  tousLesChapitres: Chapitre[] = [
    { id: 'chap1', titre: 'Les Nombres', matiere: 'Mathématiques', chapitre: 'Introduction aux nombres', contenu: 'Présentation des nombres entiers, décimaux et rationnels', objectifs: ['Comprendre les nombres entiers', 'Maîtriser les nombres décimaux'] },
    { id: 'chap2', titre: 'Algèbre', matiere: 'Mathématiques', chapitre: 'Équations et inéquations', contenu: 'Introduction aux équations du premier degré', objectifs: ['Résoudre des équations simples', 'Appliquer les inéquations'] },
    { id: 'chap3', titre: 'Mécanique', matiere: 'Physique', chapitre: 'Les lois du mouvement', contenu: 'Notions de force, masse et accélération', objectifs: ['Comprendre les lois de Newton', 'Résoudre des problèmes de mouvement'] },
    { id: 'chap4', titre: 'Chimie Organique', matiere: 'Chimie', chapitre: 'Hydrocarbures', contenu: 'Introduction aux alcanes, alcènes et alcynes', objectifs: ['Identifier les types d’hydrocarbures', 'Écrire les formules chimiques'] }
  ];

  // Chapitres filtrés selon la matière
  chapitresDisponibles: Chapitre[] = [];

  questionnaire: Questionnaire = {
    titre: '',
    matiere: '',
    chapitre: '',
    duree: undefined,
    description: '',
    questions: [],
    dateCreation: new Date(),
    auteur: 'Enseignant'
  };

  parametresGeneration: ParametresGeneration = {
    titre: '',
    matiere: '',
    nombreQuestions: 10,
    duree: undefined,
    chapitres: [],
    typesQuestions: { qcm: true, qcu: true, vraiFaux: true, texteLibre: false }
  };

  generationEnCours = false;
  questionnaireGenere: Questionnaire | null = null;

  editorConfig: AngularEditorConfig = {
    editable: true,
    spellcheck: true,
    height: '150px',
    placeholder: 'Entrez votre texte ici...',
    enableToolbar: true,
    showToolbar: true,
    fonts: [
      { class: 'arial', name: 'Arial' },
      { class: 'times-new-roman', name: 'Times New Roman' },
      { class: 'calibri', name: 'Calibri' }
    ],
    sanitize: true,
    toolbarPosition: 'top'
  };

  constructor(private questionnaireService: QuestionnaireService) {}

  ngOnInit(): void {}

  // ===== MODE MANUEL =====
 changerMode(event: Event): void {
  const select = event.target as HTMLSelectElement;
  this.modeCreation = select.value as 'manuel' | 'automatique';
  if (this.modeCreation === 'automatique') {
    // Remplacer l'appel à chargerChapitresDisponibles() par un filtrage local
    this.chapitresDisponibles = this.tousLesChapitres.filter(c => c.matiere === this.parametresGeneration.matiere);
  }
}


  // Filtrer les chapitres selon la matière
  onMatiereChangeManuel(): void {
    if (!this.questionnaire.matiere) {
      this.chapitresDisponibles = [];
      this.questionnaire.chapitre = '';
      return;
    }

    // Utiliser les chapitres locaux (ou via service si besoin)
    this.chapitresDisponibles = this.tousLesChapitres.filter(c => c.matiere === this.questionnaire.matiere);

    // Vérifier si le chapitre sélectionné est encore valide
    const chapitreExiste = this.chapitresDisponibles.some(c => c.chapitre === this.questionnaire.chapitre);
    if (!chapitreExiste) this.questionnaire.chapitre = '';
  }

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

  ajouterQuestionDepuisBanque(q: Question): void {
    this.questionnaire.questions.push(q);
  }

  retirerQuestion(index: number): void {
    this.questionnaire.questions.splice(index, 1);
  }

  supprimerQuestion(index: number): void {
    if (confirm('Supprimer cette question ?')) {
      this.questionnaire.questions.splice(index, 1);
    }
  }

  changerTypeQuestion(i: number): void {
    const q = this.questionnaire.questions[i];
    if (q.type === 'qcm' || q.type === 'qcu') {
      q.reponses = [
        { texte: '', correcte: false },
        { texte: '', correcte: false }
      ];
      q.reponseVraiFaux = undefined;
    } else if (q.type === 'vrai_faux') {
      q.reponses = [];
      q.reponseVraiFaux = undefined;
    } else {
      q.reponses = [];
      q.reponseVraiFaux = undefined;
    }
  }

  ajouterReponse(i: number): void {
    const q = this.questionnaire.questions[i];
    q.reponses?.push({ texte: '', correcte: false });
  }

  supprimerReponse(i: number, j: number): void {
    const q = this.questionnaire.questions[i];
    if (q.reponses && q.reponses.length > 2) {
      q.reponses.splice(j, 1);
    } else {
      alert('Min. 2 réponses.');
    }
  }

  marquerReponseCorrecte(i: number, j: number, type: 'unique' | 'multiple'): void {
    const q = this.questionnaire.questions[i];
    if (!q.reponses) return;
    if (type === 'unique') {
      q.reponses.forEach((r, idx) => r.correcte = idx === j);
    } else {
      q.reponses[j].correcte = !q.reponses[j].correcte;
    }
  }

  // ===== VALIDATION DÉTAILLÉE =====
  verifierQuestionnaire(): ErreurQuestionnaire[] {
    const erreurs: ErreurQuestionnaire[] = [];

    // Vérifications globales
    if (!this.questionnaire.titre) erreurs.push({ questionIndex: -1, message: 'Titre manquant' });
    if (!this.questionnaire.matiere) erreurs.push({ questionIndex: -1, message: 'Matière manquante' });
    if (!this.questionnaire.chapitre) erreurs.push({ questionIndex: -1, message: 'Chapitre manquant' });
    if (!this.questionnaire.duree || this.questionnaire.duree <= 0) erreurs.push({ questionIndex: -1, message: 'Durée invalide' });
    if (!this.questionnaire.questions || this.questionnaire.questions.length === 0) erreurs.push({ questionIndex: -1, message: 'Aucune question définie' });

    // Vérifications par question
    this.questionnaire.questions.forEach((q, idx) => {
      if (!q.enonce || q.enonce.trim() === '') erreurs.push({ questionIndex: idx, message: 'Énoncé manquant' });
      if (!q.points || q.points <= 0) erreurs.push({ questionIndex: idx, message: 'Points non définis ou ≤ 0' });

      switch (q.type) {
        case 'qcm':
        case 'qcu':
          if (!q.reponses || q.reponses.length < 2) erreurs.push({ questionIndex: idx, message: 'Au moins 2 réponses nécessaires' });
          else {
            q.reponses.forEach((r, rIdx) => {
              if (!r.texte || r.texte.trim() === '') erreurs.push({ questionIndex: idx, message: `Texte de la réponse ${rIdx + 1} manquant` });
            });
            if (!q.reponses.some(r => r.correcte)) erreurs.push({ questionIndex: idx, message: 'Aucune réponse correcte définie' });
          }
          break;
        case 'vrai_faux':
          if (q.reponseVraiFaux === undefined) erreurs.push({ questionIndex: idx, message: 'Réponse vrai/faux non définie' });
          break;
        case 'texte_libre':
          break;
        default:
          erreurs.push({ questionIndex: idx, message: 'Type de question inconnu' });
      }
    });

    return erreurs;
  }

  // ===== SAUVEGARDE =====
  sauvegarderQuestionnaire(): void {
    const erreurs = this.verifierQuestionnaire();

    if (erreurs.length > 0) {
      let message = 'Le questionnaire contient des erreurs :\n';
      erreurs.forEach(e => {
        if (e.questionIndex === -1) message += `• ${e.message}\n`;
        else message += `• Question ${e.questionIndex + 1} : ${e.message}\n`;
      });
      alert(message);
      return;
    }

    this.questionnaireService.sauvegarderQuestionnaire(this.questionnaire).subscribe({
      next: () => { alert('Questionnaire sauvegardé !'); this.reinitialiserQuestionnaire(); },
      error: () => { alert('Erreur de sauvegarde.'); }
    });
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

  // ===== MODE AUTOMATIQUE =====
  onMatiereChangeAuto(): void {
    if (!this.parametresGeneration.matiere) {
      this.chapitresDisponibles = [];
      this.parametresGeneration.chapitres = [];
      return;
    }
    this.chapitresDisponibles = this.tousLesChapitres.filter(c => c.matiere === this.parametresGeneration.matiere);
  }

  toggleChapitre(id: string): void {
    const idx = this.parametresGeneration.chapitres.indexOf(id);
    if (idx > -1) this.parametresGeneration.chapitres.splice(idx, 1);
    else this.parametresGeneration.chapitres.push(id);
  }

  parametresGenerationValides(): boolean {
    return !!(
      this.parametresGeneration.titre &&
      this.parametresGeneration.matiere &&
      this.parametresGeneration.chapitres.length > 0 &&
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
      next: (q) => { this.questionnaireGenere = q; this.generationEnCours = false; },
      error: () => { alert('Erreur génération.'); this.generationEnCours = false; }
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
