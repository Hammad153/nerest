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

@Controller('users')
export class UsersController {
  constructor(private readonly usersSvc: UsersService) {}

  @Get('')
  findAll(@Query('role') role?: 'ADMIN' | 'INTERN' | 'ENGINEER') {
    return this.usersSvc.findAll(role);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: string) {
    return this.usersSvc.findOne(+id);
  }

  @Post()
  create(
    @Body(ValidationPipe)
    createUser: CreateUserDto,
  ) {
    return this.usersSvc.create(createUser);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: string,
    @Body(ValidationPipe)
    updatedUser: UpdateUserDto,
  ) {
    return this.usersSvc.update(+id, updatedUser);
  }

  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: string) {
    return this.usersSvc.delete(+id);
  }
}
