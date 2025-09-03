import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { QuestionnaireService, Questionnaire, Question, Reponse } from '../../../../services/questionnaire.service';
import { FormBuilder, FormGroup, FormArray, FormControl } from '@angular/forms';

@Component({
  selector: 'app-passer-test',
  templateUrl: './passer-test.component.html',
  styleUrls: ['./passer-test.component.css']
})
export class PasserTestComponent implements OnInit {

  questionnaire!: Questionnaire;
  questionnaireForm!: FormGroup;
  submitted = false;
  score = 0;

  constructor(
    private route: ActivatedRoute,
    private questionnaireService: QuestionnaireService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') || '';
    
    // Récupérer le questionnaire
    this.questionnaireService.getQuestionnaire(id).subscribe(q => {
      this.questionnaire = q;
      this.initForm();
    });
  }

  initForm() {
    this.questionnaireForm = this.fb.group({
      questions: this.fb.array(
        this.questionnaire.questions.map(q => this.initQuestionForm(q))
      )
    });
  }

  initQuestionForm(question: Question): FormGroup {
    if (question.type === 'qcm') {
      return this.fb.group({
        reponses: this.fb.array(
          question.reponses.map(r => this.fb.control(false))
        )
      });
    } else if (question.type === 'qcu') {
      return this.fb.group({
        reponse: this.fb.control(null)
      });
    } else if (question.type === 'vrai_faux') {
      return this.fb.group({
        reponseVraiFaux: this.fb.control(null)
      });
    } else { // texte_libre
      return this.fb.group({
        reponseTexte: this.fb.control('')
      });
    }
  }

  get questionsControls(): FormArray {
    return this.questionnaireForm.get('questions') as FormArray;
  }

  onSubmit() {
    this.submitted = true;
    this.score = 0;

    this.questionnaire.questions.forEach((q, i) => {
      const answerGroup = this.questionsControls.at(i) as FormGroup;

      if (q.type === 'qcm') {
        const userAnswers = answerGroup.get('reponses')!.value as boolean[];
        q.reponses.forEach((r, idx) => {
          if (r.correcte && userAnswers[idx]) this.score += q.points || 1;
        });
      } else if (q.type === 'qcu') {
        const userIndex = answerGroup.get('reponse')!.value;
        if (userIndex !== null && q.reponses[userIndex]?.correcte) this.score += q.points;
      } else if (q.type === 'vrai_faux') {
        if (answerGroup.get('reponseVraiFaux')!.value === q.reponseVraiFaux) this.score += q.points;
      } 
      // texte_libre = à corriger manuellement
    });

    console.log('Score obtenu :', this.score);
  }
}
