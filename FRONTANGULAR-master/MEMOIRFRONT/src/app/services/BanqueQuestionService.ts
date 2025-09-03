import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Question {
  id?: string;
  type: 'qcm' | 'qcu' | 'vrai_faux' | 'texte_libre';
  enonce: string;
  points: number;
  difficulte?: 'facile' | 'moyen' | 'difficile';
  reponses?: { texte: string; correcte: boolean }[];
  chapitre?: string;
  matiere?: string;
}

@Injectable({ providedIn: 'root' })
export class BanqueQuestionService {
  private questions: Question[] = [
    { id: '1', type: 'qcm', enonce: 'Q1 Math', points: 1, matiere: 'Mathématiques', chapitre: 'Chapitre 1', reponses: [{ texte: 'A', correcte: true }, { texte: 'B', correcte: false }] },
    { id: '2', type: 'qcu', enonce: 'Q2 Physique', points: 2, matiere: 'Physique', chapitre: 'Chapitre 1', reponses: [{ texte: 'Vrai', correcte: true }, { texte: 'Faux', correcte: false }] }
  ];

  getQuestions(): Observable<Question[]> {
    return of(this.questions);
  }

  getQuestionsFiltrees(filtre: { matiere?: string; chapitre?: string; difficulte?: string }): Observable<Question[]> {
    let result = this.questions;
    if (filtre.matiere) result = result.filter(q => q.matiere === filtre.matiere);
    if (filtre.chapitre) result = result.filter(q => q.chapitre === filtre.chapitre);
    if (filtre.difficulte) result = result.filter(q => q.difficulte === filtre.difficulte);
    return of(result);
  }

  ajouterQuestion(q: Question): Observable<Question> {
    q.id = Date.now().toString();
    this.questions.push(q);
    return of(q);
  }

  supprimerQuestion(id: string): Observable<any> {
    this.questions = this.questions.filter(q => q.id !== id);
    return of({ success: true });
  }
}
