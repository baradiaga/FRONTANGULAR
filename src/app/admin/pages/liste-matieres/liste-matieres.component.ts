import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-liste-matieres',
  templateUrl: './liste-matieres.component.html',
  styleUrls: ['./liste-matieres.component.css']
})
export class ListeMatieresComponent implements OnInit {
  chapitresParMatiere: { [matiere: string]: any[] } = {};
  contenuVisible: { [matiere: string]: boolean } = {};
  matiereSelectionnee: string = '';

  ngOnInit(): void {
    this.chargerChapitresDepuisLocalStorage();
  }

  // Charger et regrouper les chapitres par matière
  chargerChapitresDepuisLocalStorage(): void {
    const chapitres = JSON.parse(localStorage.getItem('chapitres') || '[]');

    this.chapitresParMatiere = chapitres.reduce((acc: any, chapitre: any) => {
      if (!acc[chapitre.matiere]) {
        acc[chapitre.matiere] = [];
      }
      acc[chapitre.matiere].push(chapitre);
      return acc;
    }, {});
  }

  // Afficher ou masquer la structure complète d'une matière
  toggleContenu(matiere: string): void {
    this.contenuVisible[matiere] = !this.contenuVisible[matiere];
  }

  isContenuVisible(matiere: string): boolean {
    return !!this.contenuVisible[matiere];
  }

  getMatieres(): string[] {
    return Object.keys(this.chapitresParMatiere);
  }
  getSectionsUniques(sections: any[]): any[] {
      console.log('Sections reçues:', sections);

  if (!sections || !Array.isArray(sections)) {
    return [];
  }

  const titresVus = new Set<string>();
  return sections.filter(section => {
    const titre = section?.titre  || section.label || 'Sans titre';
    if (!titresVus.has(titre)) {
      titresVus.add(titre);
      return true;
    }
    return false;
  });
}

}
