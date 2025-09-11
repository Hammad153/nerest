import { Injectable, UnauthorizedException } from '@nestjs/common';
import { EmployeesService } from 'src/employees/employees.service';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(
    private employeeSvc: EmployeesService,
    private jwtService: JwtService,
    private configSvc: ConfigService,
  ) {}

  async signIn(email: string, pass: string): Promise<{ access_token: string }> {
    const user = await this.employeeSvc.findOneByEmail(email);

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    const isMatch = await bcrypt.compare(pass, user.password);
    if (!isMatch) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = {
      sub: user.id,
      username: user.name,
      roles: Array.isArray(user.role) ? user.role : [user.role],
    };
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }

  getJwt(): string {
    const jwtSecret = this.configSvc.get<string>('JWT_SECRET');
    if (!jwtSecret) {
      throw new Error('JWT_SECRET is not defined in configuration');
    }
    return jwtSecret;
  }
}
