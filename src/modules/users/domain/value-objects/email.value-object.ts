import { BadRequestException } from '@nestjs/common';

export class EmailValueObject {
  private constructor(private readonly value: string) {}

  static create(email: string): EmailValueObject {
    const normalizedEmail = email.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(normalizedEmail)) {
      throw new BadRequestException('Invalid email address');
    }

    return new EmailValueObject(normalizedEmail);
  }

  toString(): string {
    return this.value;
  }
}
