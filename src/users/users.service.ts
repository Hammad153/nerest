import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  private users = [
    {
      id: 1,
      name: 'Alice Johnson',
      email: 'alicejohnson@gmail.com',
      role: 'ADMIN',
    },
    {
      id: 2,
      name: 'Bob Smith',
      email: 'bobsmith1234@gmail.com',
      role: 'ENGINEER',
    },
    {
      id: 3,
      name: 'Carol Davis',
      email: 'caroldavis@gmail.com',
      role: 'INTERN',
    },
    {
      id: 4,
      name: 'David Wilson',
      email: 'davidwilson@gmail.com',
      role: 'ENGINEER',
    },
    {
      id: 5,
      email: 'evebrown1234@gmail.com',
      name: 'Eve Brown',
      role: 'ADMIN',
    },
  ];

  findAll(role?: 'INTERN' | 'ENGINEER' | 'ADMIN') {
    if (role) {
      return this.users.filter((user) => user.role === role);
    }

    return this.users;
  }

  findOne(id: number) {
    const user = this.users.find((user) => user?.id === id);
    return user;
  }

  create(user: {
    name: string;
    email: string;
    role: 'INTERN' | 'ENGINEER' | 'ADMIN';
  }) {
    const usersByHighestId = [...this.users].sort((a, b) => b?.id - a?.id);

    const newUser = {
      id: +usersByHighestId[0].id + 1,
      ...user,
    };

    this.users.push(newUser);
    return newUser;
  }

  update(
    id: number,
    updatedUser: {
      name?: string;
      email?: string;
      role?: 'INTERN' | 'ENGINEER' | 'ADMIN';
    },
  ) {
    this.users = this.users.map((user) => {
      if (user.id === id) {
        return { ...user, ...updatedUser };
      }
      return user;
    });

    return this.findOne(id);
  }

  delete(id: number) {
    const removedUser = this.findOne(id);
    if (removedUser) {
      return this.users.filter((user) => user.id !== id);
    }

    return removedUser;
  }
}
