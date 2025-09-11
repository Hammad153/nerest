import { IsEmail, IsString, IsNotEmpty, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateEmployeeDto {
  @ApiProperty({ description: 'the name of the created employee' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ description: 'the email of the created employee' })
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
