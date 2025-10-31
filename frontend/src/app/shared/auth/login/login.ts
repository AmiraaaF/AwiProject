import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth-services';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  
  // Propriétés pour le formulaire (compatibles avec ngModel)
  protected login = '';
  protected password = '';
  
  // États exposés du service
  protected readonly isLoading = this.authService.isLoading;
  protected readonly error = this.authService.error;
  
  // Méthode de connexion
  onSubmit() {
    console.log(' Tentative de connexion avec:', this.login, this.password); // DEBUG
    
    if (!this.login || !this.password) {
      console.log(' Champs manquants'); // DEBUG
      return; // Ne rien faire si les champs sont vides
    }
    
    // Appel du service d'authentification
    this.authService.login(this.login, this.password);
    
    // Observer les changements d'état pour redirection
    // Utiliser un effect pour observer les changements
    const checkLogin = () => {
      console.log(' Vérification état:', {
        isLoading: this.authService.isLoading(),
        isLoggedIn: this.authService.isLoggedIn(),
        error: this.authService.error()
      }); // DEBUG
      
      if (!this.authService.isLoading()) {
        if (this.authService.isLoggedIn()) {
          console.log(' Connexion réussie, redirection...'); // DEBUG
          this.router.navigate(['/']); // Rediriger vers la page d'accueil
        } else if (this.authService.error()) {
          console.log(' Erreur de connexion:', this.authService.error()); // DEBUG
        }
      } else {
        // Réessayer dans 500ms si encore en chargement
        setTimeout(checkLogin, 500);
      }
    };
    
    // Commencer à vérifier après 100ms
    setTimeout(checkLogin, 100);
  }
}


