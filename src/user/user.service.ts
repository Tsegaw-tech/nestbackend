import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {
  private readonly users = [
    { id: 1, name: 'Tsegaw Wayessa' },
    { id: 2, name: 'Lidet Girma' },
  ];

  getUsers(name?: string) {
    if (!name) {
      return this.users;
    }

    const normalizedName = name.toLowerCase();

    return this.users.filter((user) =>
      user.name.toLowerCase().includes(normalizedName),
    );
  }
}
