import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { CreateUserUseCase } from '../../application/use-cases/create-user.use-case';
import { FindUserByEmailUseCase } from '../../application/use-cases/find-user-by-email.use-case';
import { CreateUserDto } from '../dto/create-user.dto';

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly findUserByEmailUseCase: FindUserByEmailUseCase,
  ) {}

  @Get('by-email')
  @ApiOperation({ summary: 'Find a user by email' })
  @ApiQuery({ name: 'email', required: true, type: String })
  async findByEmail(@Query('email') email: string) {
    const user = await this.findUserByEmailUseCase.execute(email);

    return {
      exists: Boolean(user),
      user: user
        ? {
            id: user.id,
            email: user.email,
            createdAt: user.createdAt,
          }
        : null,
    };
  }

  @Post()
  @ApiOperation({ summary: 'Create a new user' })
  async create(@Body() payload: CreateUserDto) {
    const user = await this.createUserUseCase.execute(payload.email);

    return {
      id: user.id,
      email: user.email,
      createdAt: user.createdAt,
    };
  }
}
