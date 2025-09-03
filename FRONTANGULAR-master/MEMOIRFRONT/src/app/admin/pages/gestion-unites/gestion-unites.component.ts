import { Component, OnInit, OnDestroy } from '@angular/core';


interface UniteEnseignement {
  nom: string;
  code: string;
  description: string;
  credit: number;
  semestre: number;
  responsable: string;
  objectifs: string;
}

@Component({
  selector: 'app-gestion-unites',
  templateUrl: './gestion-unites.component.html',
  styleUrls: ['./gestion-unites.component.css']
})
export class GestionUnitesComponent implements OnInit, OnDestroy {
  afficherFormulaire = false;
  ue: UniteEnseignement = this.initUe();
  uniteList: UniteEnseignement[] = [];
  afficherTableau: boolean = true;

  // Ajout pour ngx-editor


  ngOnInit(): void {
    
  }

  ngOnDestroy(): void {
    
  }

  initUe(): UniteEnseignement {
    return {
      nom: '',
      code: '',
      description: '',
      credit: 0,
      semestre: 1,
      responsable: '',
      objectifs: ''
    };
  }

  onSubmit() {
    this.uniteList.push({ ...this.ue });
    this.ue = this.initUe();
    this.afficherFormulaire = false;
  }

  onReset() {
    this.ue = this.initUe();
    this.afficherFormulaire = false;
  }

  supprimerUnite(index: number) {
    this.uniteList.splice(index, 1);
  }

  modifierUnite(index: number) {
    this.ue = { ...this.uniteList[index] };
    this.uniteList.splice(index, 1);
    this.afficherFormulaire = true;
  }
}
