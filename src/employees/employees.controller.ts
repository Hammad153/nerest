import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  Ip,
} from '@nestjs/common';
import { EmployeesService } from './employees.service';
import { Role } from 'generated/prisma';
import { Throttle, SkipThrottle } from '@nestjs/throttler';
import { MyLoggerService } from 'src/my-logger/my-logger.service';
import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiQuery,
  ApiResponse,
} from '@nestjs/swagger';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { Roles } from 'decorators/roles.decorator';

@SkipThrottle()
@Controller('employees')
export class EmployeesController {
  constructor(
    private readonly employeesService: EmployeesService,
    private readonly logger: MyLoggerService,
  ) {}

  @Post()
  @ApiCreatedResponse({
    description: 'User created successfully',
  })
  @ApiBadRequestResponse({ description: 'employee not created, try again' })
  @ApiResponse({
    status: 201,
    description: 'The record has been successfully created.',
  })
  create(@Body() createEmployeeDto: CreateEmployeeDto) {
    return this.employeesService.create(createEmployeeDto);
  }

  @Roles(Role?.ADMIN)
  @Get()
  @ApiQuery({
    name: 'role',
    required: false,
    enum: Role,
  })
  @ApiBadRequestResponse({ description: 'cannot get employees' })
  findAll(@Ip() ip: string, @Query('role') role?: Role) {
    this.logger.log(`Request for ALL Employees\t${ip}`);
    return this.employeesService.findAll(role);
  }

  @Throttle({ short: { ttl: 1000, limit: 1 } })
  @ApiBadRequestResponse({ description: 'cannot get this employee' })
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.employeesService.findOne(+id);
  }

  @Patch(':id')
  @ApiBadRequestResponse({ description: 'cannot update employee' })
  @ApiResponse({
    status: 201,
    description: 'employee updated successfully.',
  })
  update(
    @Param('id') id: string,
    @Body() updateEmployeeDto: UpdateEmployeeDto,
  ) {
    return this.employeesService.update(+id, updateEmployeeDto);
  }

  @Delete(':id')
  @ApiBadRequestResponse({ description: 'cannot delete employee' })
  @ApiResponse({
    status: 201,
    description: 'employee deleted successfully.',
  })
  remove(@Param('id') id: string) {
    return this.employeesService.remove(+id);
  }
}
