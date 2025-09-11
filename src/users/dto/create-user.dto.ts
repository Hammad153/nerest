import { IsEmail, IsString, IsNotEmpty, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ description: 'the name of the created user' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ description: 'the email of the created user' })
  @IsEmail()
  email: string;

  @ApiProperty({
    enum: ['ADMIN', 'INTERN', 'ENGINEER'],
    description: 'user can be of either of these three roles',
  })
  @IsEnum(['ADMIN', 'INTERN', 'ENGINEER'], {
    message: 'Valid role is required',
  })
  role: 'ADMIN' | 'INTERN' | 'ENGINEER';
}
