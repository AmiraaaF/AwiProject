import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  //gérer la liste des utilisateurs
  private users: Array<{ id: number; login: string; role: string }> = [
    { id: 1, login: 'admin', role: 'admin' },
    { id: 2, login: 'user1', role: 'user' },
    { id: 3, login: 'user2', role: 'user' },
  ];

  getUsers() {
    return this.users;
  }

  getUserById(id: number) {
    return this.users.find((user) => user.id === id);
  }
}
