import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ParcoursService, ParcoursItem, ParcoursData } from '../../../../core/services/parcours.service';

@Component({
  selector: 'app-parcours',
  templateUrl: './parcours.component.html',
  styleUrls: ['./parcours.component.css']
})
export class ParcoursComponent implements OnInit {
  typeParcours: string = '';
  chapitresFiltres: ParcoursItem[] = [];
  matieres: string[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private parcoursService: ParcoursService
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.typeParcours = params['type'] || 'RECOMMANDE';
      this.loadParcours();
    });
  }

  loadParcours() {
    const etudiantId = 1; // TODO: récupérer via auth
    this.parcoursService.getParcoursEtudiant(etudiantId).subscribe((data: ParcoursData) => {
      if (this.typeParcours === 'RECOMMANDE') {
        this.chapitresFiltres = data.recommandes;
      } else if (this.typeParcours === 'CHOISI') {
        this.chapitresFiltres = data.choisis;
      } else if (this.typeParcours === 'MIXTE') {
        this.chapitresFiltres = [...data.recommandes, ...data.choisis, ...data.mixtes];
      }

      // extraire les matières uniques
      this.matieres = Array.from(new Set(this.chapitresFiltres.map(c => c.matiere)));
    });
  }

  getChapitresParMatiere(matiere: string): ParcoursItem[] {
    return this.chapitresFiltres.filter(c => c.matiere === matiere);
  }

  voirChapitre(id: number) {
    this.router.navigate(['/chapitre', id]);
  }

  getCouleurScore(score: number): string {
    if (score < 50) return 'score-faible';
    if (score < 70) return 'score-moyen';
    return 'score-eleve';
  }
}
