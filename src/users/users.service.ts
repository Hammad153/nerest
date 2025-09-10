import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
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
      const roles = this.users.filter((user) => user.role === role);

      if (!roles.length) throw new NotFoundException('User role not found');
      return roles;
    }

    return this.users;
  }

  findOne(id: number) {
    const user = this.users.find((user) => user?.id === id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  create(createUserDto: CreateUserDto) {
    const usersByHighestId = [...this.users].sort((a, b) => b?.id - a?.id);

    const newUser = {
      id: +usersByHighestId[0].id + 1,
      ...createUserDto,
    };

    this.users.push(newUser);
    return newUser;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    this.users = this.users.map((user) => {
      if (user.id === id) {
        return { ...user, ...updateUserDto };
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
