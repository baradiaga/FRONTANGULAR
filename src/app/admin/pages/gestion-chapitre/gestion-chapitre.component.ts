import { Component, OnInit } from '@angular/core';
import { AngularEditorConfig } from '@kolkov/angular-editor';

@Component({
  selector: 'app-gestion-chapitre',
  templateUrl: './gestion-chapitre.component.html',
  styleUrls: ['./gestion-chapitre.component.css']
})
export class GestionChapitreComponent implements OnInit {
  matiereSelectionnee: string = '';
  niveauSelectionne: number | null = null;
  matieres: string[] = ['Mathématiques', 'Physique', 'Chimie'];
  niveaux: number[] = [];
  structureChargee: any = null;
  titreChapitre: string = '';       // Nouveau : titre du chapitre
  objectif: string = '';
  titresection: string = '';

  contenuParSection: {
    titre: string;                 // Nouveau : titre de la section
    contenu: string;
    ressource: File | null;
  }[] = [];

  editorConfig: AngularEditorConfig = {
    editable: true,
    spellcheck: true,
    height: '200px',
    minHeight: '100px',
    maxHeight: 'auto',
    width: 'auto',
    minWidth: '0',
    translate: 'yes',
    enableToolbar: true,
    showToolbar: true,
    placeholder: 'Entrez votre texte ici...',
    defaultParagraphSeparator: '',
    defaultFontName: '',
    defaultFontSize: '',
    fonts: [
      { class: 'arial', name: 'Arial' },
      { class: 'times-new-roman', name: 'Times New Roman' },
      { class: 'calibri', name: 'Calibri' },
      { class: 'comic-sans-ms', name: 'Comic Sans MS' }
    ],
    customClasses: [
      { name: 'quote', class: 'quote' },
      { name: 'redText', class: 'redText' },
      { name: 'titleText', class: 'titleText', tag: 'h1' }
    ],
    uploadUrl: 'v1/image',
    uploadWithCredentials: false,
    sanitize: true,
    toolbarPosition: 'top',
    toolbarHiddenButtons: [
      ['bold', 'italic'],
      ['fontSize']
    ]
  };

  ngOnInit(): void {
    // Chargement initial si besoin
  }

  onMatiereChange(): void {
    if (!this.matiereSelectionnee) {
      this.niveaux = [];
      this.niveauSelectionne = null;
      this.structureChargee = null;
      this.titreChapitre = '';
      this.contenuParSection = [];
      return;
    }

    const chapitres = JSON.parse(localStorage.getItem('chapitres') || '[]');
    const chapitresMatiere = chapitres.filter(
      (c: any) => c.matiere === this.matiereSelectionnee
    );

    const niveauxSet = new Set<number>(chapitresMatiere.map((c: any) => Number(c.niveau)));
    this.niveaux = Array.from(niveauxSet);

    this.niveauSelectionne = null;
    this.structureChargee = null;
    this.titreChapitre = '';
    this.contenuParSection = [];
  }

  tryChargerStructure() {
    if (this.matiereSelectionnee && this.niveauSelectionne !== null) {
      this.chargerStructure();
    }
  }

  chargerStructure() {
    const chapitres = JSON.parse(localStorage.getItem('chapitres') || '[]');

    const chapitre = chapitres.find(
      (c: any) =>
        c.matiere === this.matiereSelectionnee &&
        Number(c.niveau) === Number(this.niveauSelectionne)
    );

    if (chapitre) {
      this.structureChargee = chapitre;
      this.titreChapitre = chapitre.titre || '';

      this.contenuParSection = chapitre.sections.map((section: any) => ({
        titre: section.titre || '',
        contenu: '',
        ressource: null
      }));
    } else {
      this.structureChargee = null;
      this.titreChapitre = '';
      this.contenuParSection = [];
    }
  }

  enregistrerChapitreComplet() {
    const chapitreComplet = {
      matiere: this.matiereSelectionnee,
      niveau: this.niveauSelectionne,
      titre: this.titreChapitre,
      sections: this.contenuParSection.map(item => ({
        titre: item.titre,
        contenu: item.contenu,
        ressource: item.ressource?.name || null
      })),
      objectif: this.objectif
    };

    console.log('Chapitre complet prêt à être enregistré ou envoyé au backend :', chapitreComplet);
    alert('Chapitre enregistré localement (console log uniquement pour l’instant)');
  }

  onFileSelected(event: any, index: number) {
    const file = event.target.files[0];
    if (file) {
      this.contenuParSection[index].ressource = file;
      console.log(`Fichier sélectionné pour la section ${index + 1} :`, file.name);
    }
  }

  viderLocalStorage() {
    localStorage.removeItem('chapitres');
    alert('LocalStorage vidé.');
    this.structureChargee = null;
    this.titreChapitre = '';
    this.contenuParSection = [];
    this.niveaux = [];
    this.niveauSelectionne = null;
  }
}
