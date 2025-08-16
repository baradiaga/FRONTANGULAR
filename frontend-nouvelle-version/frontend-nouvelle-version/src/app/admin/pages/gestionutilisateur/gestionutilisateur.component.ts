import { Component } from '@angular/core';
interface Utilisateur {
  nom: string;
  prenom: string;
  email: string;
  motDePasse: string;
  role: string;
}
@Component({
  selector: 'app-gestionutilisateur',
  templateUrl: './gestionutilisateur.component.html',
  styleUrl: './gestionutilisateur.component.css'
})
export class GestionutilisateurComponent {
   afficherFormulaireUtilisateur = false;
  afficherListeUtilisateurs = false;

  rolesDisponibles = ['ADMIN', 'ETUDIANT', 'ENSEIGNANT', 'TUTEUR', 'TECHNOPEDAGOGUE', 'RESPONSABLE_FORMATION'];

  nouvelUtilisateur: Utilisateur = {
    nom: '',
    prenom: '',
    email: '',
    motDePasse: '',
    role: ''
  };

  utilisateurs: Utilisateur[] = [
    { nom: 'Diop', prenom: 'Awa', email: 'awa@example.com', motDePasse: '', role: 'ETUDIANT' },
    { nom: 'Fall', prenom: 'Ousmane', email: 'ousmane@example.com', motDePasse: '', role: 'ENSEIGNANT' }
  ];

  ajouterUtilisateur(): void {
    this.utilisateurs.push({ ...this.nouvelUtilisateur });
    this.nouvelUtilisateur = { nom: '', prenom: '', email: '', motDePasse: '', role: '' };
  }

  modifierRoleUtilisateur(user: Utilisateur): void {
    console.log('Rôle modifié pour', user.email, '->', user.role);
    // Tu peux ajouter ici un appel au backend si besoin
  }

}
