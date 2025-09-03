import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-gestiondesinscription',
  templateUrl: './gestiondesinscription.component.html',
  styleUrls: ['./gestiondesinscription.component.css']
})
export class GestionDesInscriptionComponent implements OnInit {
  inscriptionForm!: FormGroup;
  inscriptions: any[] = [];
  editIndex: number | null = null; // null quand on ajoute, sinon index de modification

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.inscriptionForm = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      matiere: ['', Validators.required],
      niveau: ['', Validators.required]
    });
  }

  get f() {
    return this.inscriptionForm.controls;
  }

  enregistrer(): void {
    if (this.inscriptionForm.invalid) return;

    if (this.editIndex !== null) {
      // Modification
      this.inscriptions[this.editIndex] = this.inscriptionForm.value;
      this.editIndex = null;
    } else {
      // Ajout
      this.inscriptions.push(this.inscriptionForm.value);
    }
    this.inscriptionForm.reset();
  }

  modifier(index: number): void {
    this.editIndex = index;
    this.inscriptionForm.setValue(this.inscriptions[index]);
  }

  supprimer(index: number): void {
    if (confirm('Voulez-vous vraiment supprimer cette inscription ?')) {
      this.inscriptions.splice(index, 1);
      if (this.editIndex === index) {
        this.inscriptionForm.reset();
        this.editIndex = null;
      }
    }
  }

  annuler(): void {
    this.inscriptionForm.reset();
    this.editIndex = null; 
  }
}
