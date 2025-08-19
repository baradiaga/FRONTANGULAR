import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ParcoursService, ParcoursItem } from '../../../../core/services/parcours.service';

@Component({
  selector: 'app-chapitre-detail',
  templateUrl: './chapitre-detail.component.html',
  styleUrls: ['./chapitre-detail.component.css']
})
export class ChapitreDetailComponent implements OnInit {
  chapitre?: ParcoursItem;

  constructor(
    private route: ActivatedRoute,
    private parcoursService: ParcoursService
  ) {}

  ngOnInit(): void {
    const chapitreId = Number(this.route.snapshot.paramMap.get('id'));
    const etudiantId = 1; // à remplacer par l’auth plus tard

    this.parcoursService.getParcoursEtudiant(etudiantId).subscribe(data => {
      const allChapitres = [...data.recommandes, ...data.choisis];
      this.chapitre = allChapitres.find(c => c.id === chapitreId);
    });
  }
}
