import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TestService } from '../../services/test.service';
import { Question, Test } from '../../models/test.model';
import { Chapitre } from '../../models/etudiant.model';

@Component({
  selector: 'app-test-chapitre',
  templateUrl: './test-chapitre.component.html',
  styleUrls: ['./test-chapitre.component.css']
})
export class TestChapitreComponent implements OnInit {
  chapitre: Chapitre | null = null;
  questions: Question[] = [];
  questionActuelle = 0;
  reponseSelectionnee: number | null = null;
  reponsesUtilisateur: number[] = [];
  testTermine = false;
  score = 0;
  bonnesReponses = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private testService: TestService
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const chapitreId = +params['chapitreId'];
      if (chapitreId) {
        this.chargerTest(chapitreId);
      }
    });
  }

  chargerTest(chapitreId: number): void {
    this.testService.getTestParChapitre(chapitreId).subscribe({
      next: (test: Test) => {
        this.questions = test.questions;
        this.reponsesUtilisateur = new Array(this.questions.length).fill(null);
        this.chapitre = { id: chapitreId, nom: test.title, matiereId: 0 };
      },
      error: (error) => {
        console.error('Erreur lors du chargement du test:', error);
        // Fallback avec des questions d'exemple
        this.chargerQuestionsExemple(chapitreId);
      }
    });
  }

  chargerQuestionsExemple(chapitreId: number): void {
    // Questions d'exemple pour le développement
    this.questions = [
      {
        id: 1,
        questionText: "Quelle est la formule de l'aire d'un cercle ?",
        options: ["π × r", "π × r²", "2 × π × r", "π × d"],
        correctAnswerIndex: 1
      },
      {
        id: 2,
        questionText: "Combien font 2 + 2 ?",
        options: ["3", "4", "5", "6"],
        correctAnswerIndex: 1
      },
      {
        id: 3,
        questionText: "Quelle est la racine carrée de 16 ?",
        options: ["2", "4", "8", "16"],
        correctAnswerIndex: 1
      }
    ];
    this.reponsesUtilisateur = new Array(this.questions.length).fill(null);
    this.chapitre = { id: chapitreId, nom: "Chapitre Test", matiereId: 0 };
  }

  selectionnerReponse(index: number): void {
    this.reponseSelectionnee = index;
    this.reponsesUtilisateur[this.questionActuelle] = index;
  }

  questionSuivante(): void {
    if (this.reponseSelectionnee !== null) {
      this.reponsesUtilisateur[this.questionActuelle] = this.reponseSelectionnee;
      
      if (this.questionActuelle < this.questions.length - 1) {
        this.questionActuelle++;
        this.reponseSelectionnee = this.reponsesUtilisateur[this.questionActuelle];
      } else {
        this.terminerTest();
      }
    }
  }

  questionPrecedente(): void {
    if (this.questionActuelle > 0) {
      this.questionActuelle--;
      this.reponseSelectionnee = this.reponsesUtilisateur[this.questionActuelle];
    }
  }

  terminerTest(): void {
    this.calculerScore();
    this.testTermine = true;
    
    // Sauvegarder le résultat
    const resultat = {
      chapitreId: this.chapitre?.id,
      score: this.score,
      bonnesReponses: this.bonnesReponses,
      totalQuestions: this.questions.length,
      reponses: this.reponsesUtilisateur
    };
    
    this.testService.sauvegarderResultat(resultat).subscribe({
      next: (response) => {
        console.log('Résultat sauvegardé:', response);
      },
      error: (error) => {
        console.error('Erreur lors de la sauvegarde:', error);
      }
    });
  }

  calculerScore(): void {
    this.bonnesReponses = 0;
    
    for (let i = 0; i < this.questions.length; i++) {
      if (this.reponsesUtilisateur[i] === this.questions[i].correctAnswerIndex) {
        this.bonnesReponses++;
      }
    }
    
    this.score = Math.round((this.bonnesReponses / this.questions.length) * 100);
  }

  recommencerTest(): void {
    this.questionActuelle = 0;
    this.reponseSelectionnee = null;
    this.reponsesUtilisateur = new Array(this.questions.length).fill(null);
    this.testTermine = false;
    this.score = 0;
    this.bonnesReponses = 0;
  }

  retourAuChapitre(): void {
    this.router.navigate(['/matieres']);
  }
}
