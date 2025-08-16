import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Test, Question } from '../models/test.model';

export interface ResultatTest {
  chapitreId?: number;
  score: number;
  bonnesReponses: number;
  totalQuestions: number;
  reponses: number[];
  dateTest?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class TestService {
  private apiUrl = 'http://localhost:8080/api/tests'; // URL de ton backend

  constructor(private http: HttpClient) {}

  getQuestionsByChapitre(chapitreId: number): Observable<Question[]> {
    return this.http.get<Question[]>(`${this.apiUrl}/chapitre/${chapitreId}`);
  }

  getTestParChapitre(chapitreId: number): Observable<Test> {
    return this.http.get<Test>(`${this.apiUrl}/chapitre/${chapitreId}/test`);
  }

  sauvegarderResultat(resultat: ResultatTest): Observable<any> {
    return this.http.post(`${this.apiUrl}/resultats`, resultat);
  }

  getResultatsEtudiant(etudiantId: number): Observable<ResultatTest[]> {
    return this.http.get<ResultatTest[]>(`${this.apiUrl}/resultats/etudiant/${etudiantId}`);
  }

  getResultatsParChapitre(chapitreId: number): Observable<ResultatTest[]> {
    return this.http.get<ResultatTest[]>(`${this.apiUrl}/resultats/chapitre/${chapitreId}`);
  }
}
