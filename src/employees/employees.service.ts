import { DatabaseService } from './../database/database.service';
import { Injectable } from '@nestjs/common';
import { Prisma } from 'generated/prisma';
import bcrypt from 'bcryptjs';

@Injectable()
export class EmployeesService {
  constructor(private readonly dababaseSvc: DatabaseService) {}

  async create(createEmployeeDto: Prisma.EmployeeCreateInput) {
    const hashedPassword: string = await bcrypt.hash(
      String(createEmployeeDto.password),
      10,
    );
    return this.dababaseSvc.employee.create({
      data: {
        ...createEmployeeDto,
        password: hashedPassword,
      },
    });
  }

  async findAll(role?: 'INTERN' | 'ENGINEER' | 'ADMIN') {
    if (role)
      return this.dababaseSvc.employee.findMany({
        where: {
          role,
        },
      });
    return this.dababaseSvc.employee.findMany();
  }

  async findOne(id: number) {
    return this.dababaseSvc.employee.findUnique({
      where: { id },
    });
  }

  async findOneByEmail(email: string) {
    return this.dababaseSvc.employee.findUnique({
      where: { email },
    });
  }

  async update(id: number, updateEmployeeDto: Prisma.EmployeeUpdateInput) {
    return this.dababaseSvc.employee.update({
      where: {
        id,
      },
      data: updateEmployeeDto,
    });
  }

  async remove(id: number) {
    return this.dababaseSvc.employee.delete({
      where: {
        id,
      },
    });
  }
}
