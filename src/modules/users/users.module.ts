import { USER_REPOSITORY } from '@core/constants/injection-tokens';
import { Module } from '@nestjs/common';
import { CreateUserUseCase } from './application/use-cases/create-user.use-case';
import { FindUserByEmailUseCase } from './application/use-cases/find-user-by-email.use-case';
import { UsersController } from './infrastructure/controllers/users.controller';
import { FirestoreUserRepository } from './infrastructure/repositories/firestore-user.repository';

@Module({
  controllers: [UsersController],
  providers: [
    CreateUserUseCase,
    FindUserByEmailUseCase,
    FirestoreUserRepository,
    {
      provide: USER_REPOSITORY,
      useExisting: FirestoreUserRepository,
    },
  ],
  exports: [CreateUserUseCase, FindUserByEmailUseCase, USER_REPOSITORY],
})
export class UsersModule {}
