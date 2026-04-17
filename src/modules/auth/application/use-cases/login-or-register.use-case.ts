import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { CreateUserUseCase } from '@modules/users/application/use-cases/create-user.use-case';
import { FindUserByEmailUseCase } from '@modules/users/application/use-cases/find-user-by-email.use-case';

@Injectable()
export class LoginOrRegisterUseCase {
  constructor(
    private readonly findUserByEmailUseCase: FindUserByEmailUseCase,
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly jwtService: JwtService,
  ) {}

  async execute(email: string, createIfMissing = false) {
    const existingUser = await this.findUserByEmailUseCase.execute(email);

    if (existingUser) {
      const accessToken = await this.jwtService.signAsync({
        sub: existingUser.id,
        email: existingUser.email,
      });

      return {
        exists: true,
        created: false,
        accessToken,
        expiresIn: 3600,
        expiresAt: new Date(Date.now() + 3600 * 1000).toISOString(),
        user: {
          id: existingUser.id,
          email: existingUser.email,
          createdAt: existingUser.createdAt,
        },
      };
    }

    if (!createIfMissing) {
      return {
        exists: false,
        created: false,
        accessToken: null,
        expiresIn: null,
        expiresAt: null,
        user: null,
      };
    }

    const createdUser = await this.createUserUseCase.execute(email);
    const accessToken = await this.jwtService.signAsync({
      sub: createdUser.id,
      email: createdUser.email,
    });

    return {
      exists: false,
      created: true,
      accessToken,
      expiresIn: 3600,
      expiresAt: new Date(Date.now() + 3600 * 1000).toISOString(),
      user: {
        id: createdUser.id,
        email: createdUser.email,
        createdAt: createdUser.createdAt,
      },
    };
  }
}
