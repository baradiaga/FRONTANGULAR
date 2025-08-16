import { Component } from '@angular/core';


interface UniteEnseignement {
  code: string;
  nom: string;
}

interface ElementConstitutif {
  id: number;
  nom: string;
  code: string;
  description: string;
  credit: number;
  responsable: string;
  uniteCode: string;  // Pour associer à une UE
}

@Component({
  selector: 'app-gestion-element-constitutif',
  templateUrl: './gestion-element-constitutif.component.html',
  styleUrls: ['./gestion-element-constitutif.component.css']  // <== corrigé
})
export class GestionElementConstitutifComponent {
  unites: UniteEnseignement[] = [
    { code: 'UE101', nom: 'Mathématiques Générales' },
    { code: 'UE102', nom: 'Informatique de base' }
  ];

  selectedUniteCode: string = '';
  elementFormVisible = false;

  elements: ElementConstitutif[] = [];

  ec = this.initEC();
  editingIndex: number | null = null;

  initEC() {
    return {
      id: 0,
      nom: '',
      code: '',
      description: '',
      credit: 0,
      responsable: '',
      uniteCode: ''
    };
  }

  onSelectUnite(code: string) {
    this.selectedUniteCode = code;
    this.loadElementsForUnite(code);
    this.elementFormVisible = false;
    this.editingIndex = null;
  }

  loadElementsForUnite(code: string) {
    // Filtrer les éléments liés à l'unité sélectionnée (simulé en local)
    this.elements = this.elements.filter(e => e.uniteCode === code);
  }

  showFormForNew() {
    this.ec = this.initEC();
    this.ec.uniteCode = this.selectedUniteCode;
    this.elementFormVisible = true;
    this.editingIndex = null;
  }

  onSubmit() {
    if (this.editingIndex !== null) {
      this.elements[this.editingIndex] = { ...this.ec };
    } else {
      this.ec.id = Date.now();
      this.elements.push({ ...this.ec });
    }
    this.elementFormVisible = false;
    this.ec = this.initEC();
    this.editingIndex = null;
  }

  onEdit(index: number) {
    this.ec = { ...this.elements[index] };
    this.elementFormVisible = true;
    this.editingIndex = index;
  }

  onDelete(index: number) {
    this.elements.splice(index, 1);
  }

  onCancel() {
    this.elementFormVisible = false;
    this.ec = this.initEC();
    this.editingIndex = null;
  }
}
