import { USER_REPOSITORY } from '@core/constants/injection-tokens';
import { Inject, Injectable } from '@nestjs/common';
import { IUserRepository } from '../../domain/contracts/user.contract';
import { EmailValueObject } from '../../domain/value-objects/email.value-object';

@Injectable()
export class FindUserByEmailUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
  ) {}

  execute(email: string) {
    return this.userRepository.findByEmail(
      EmailValueObject.create(email).toString(),
    );
  }
}
