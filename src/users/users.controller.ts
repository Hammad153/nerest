import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  ValidationPipe,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import {
  ApiBadRequestResponse,
  ApiBody,
  ApiCreatedResponse,
  ApiQuery,
  ApiResponse,
} from '@nestjs/swagger';

@Controller('users')
export class UsersController {
  constructor(private readonly usersSvc: UsersService) {}

  @Get('')
  @ApiQuery({
    name: 'role',
    required: false,
    enum: ['ADMIN', 'INTERN', 'ENGINEER'],
  })
  @ApiBadRequestResponse({ description: 'cannot get employees' })
  findAll(@Query('role') role?: 'ADMIN' | 'INTERN' | 'ENGINEER') {
    return this.usersSvc.findAll(role);
  }

  @Get(':id')
  @ApiQuery({
    name: 'role',
    required: false,
    enum: ['ADMIN', 'INTERN', 'ENGINEER'],
  })
  @ApiBadRequestResponse({ description: 'cannot get this user' })
  findOne(@Param('id', ParseIntPipe) id: string) {
    return this.usersSvc.findOne(+id);
  }

  @Post()
  @ApiBody({ type: [CreateUserDto] })
  @ApiCreatedResponse({
    description: 'User created successfully',
    type: CreateUserDto,
  })
  @ApiBadRequestResponse({ description: 'User not created, try again' })
  create(
    @Body(ValidationPipe)
    createUser: CreateUserDto,
  ) {
    return this.usersSvc.create(createUser);
  }

  @Patch(':id')
  @ApiBadRequestResponse({ description: 'cannot update user' })
  @ApiResponse({
    status: 201,
    description: 'user updated successfully.',
  })
  update(
    @Param('id', ParseIntPipe) id: string,
    @Body(ValidationPipe)
    updatedUser: UpdateUserDto,
  ) {
    return this.usersSvc.update(+id, updatedUser);
  }

  @Delete(':id')
  @ApiBadRequestResponse({ description: 'cannot delete user' })
  @ApiResponse({
    status: 201,
    description: 'user deleted successfully.',
  })
  delete(@Param('id', ParseIntPipe) id: string) {
    return this.usersSvc.delete(+id);
  }
}
