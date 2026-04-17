import { EmailValueObject } from '../value-objects/email.value-object';

export class UserEntity {
  constructor(
    public readonly id: string,
    public readonly email: string,
    public readonly createdAt: string,
  ) {}

  static create(params: {
    id: string;
    email: string;
    createdAt?: string;
  }): UserEntity {
    return new UserEntity(
      params.id,
      EmailValueObject.create(params.email).toString(),
      params.createdAt ?? new Date().toISOString(),
    );
  }
}
