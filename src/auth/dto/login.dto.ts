import { IsEmail, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ description: 'the email of the employee' })
  @IsEmail()
  email: string;

  @ApiProperty({ description: 'the password of the employee' })
  @IsString()
  @MinLength(6)
  password: string;
}
