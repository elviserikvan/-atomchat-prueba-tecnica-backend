import { USER_REPOSITORY } from '@core/constants/injection-tokens';
import { ConflictException, Inject, Injectable } from '@nestjs/common';
import { IUserRepository } from '../../domain/contracts/user.contract';
import { UserEntity } from '../../domain/entities/user.entity';

@Injectable()
export class CreateUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(email: string) {
    const existingUser = await this.userRepository.findByEmail(email);

    if (existingUser) {
      throw new ConflictException('User already exists');
    }

    const user = UserEntity.create({
      id: crypto.randomUUID(),
      email,
    });

    return this.userRepository.create(user);
  }
}
