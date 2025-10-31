import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { UserDto } from '../types/user-dto';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly http = inject(HttpClient);
  
  // État avec signals
  readonly users = signal<UserDto[]>([]);
  readonly isLoading = signal(false);
  readonly error = signal<string | null>(null);

  // Charger tous les utilisateurs
  loadAll() {
    this.isLoading.set(true);
    this.error.set(null);
    
    this.http.get<UserDto[]>(`${environment.apiUrl}/users`, { 
      withCredentials: true 
    }).subscribe({
      next: (users) => {
        this.users.set(users);
      },
      error: (err) => {
        this.error.set('Erreur lors du chargement des utilisateurs');
        console.error('Erreur UserService:', err);
      },
      complete: () => {
        this.isLoading.set(false);
      }
    });
  }
}