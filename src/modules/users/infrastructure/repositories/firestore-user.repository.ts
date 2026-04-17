import { FIRESTORE_DB } from '@core/constants/injection-tokens';
import { Inject, Injectable } from '@nestjs/common';
import { Firestore } from 'firebase-admin/firestore';
import { IUserRepository } from '../../domain/contracts/user.contract';
import { UserEntity } from '../../domain/entities/user.entity';

type UserDocument = {
  email: string;
  createdAt: string;
};

@Injectable()
export class FirestoreUserRepository implements IUserRepository {
  private readonly collectionName = 'users';

  constructor(
    @Inject(FIRESTORE_DB)
    private readonly firestore: Firestore,
  ) {}

  async findByEmail(email: string): Promise<UserEntity | null> {
    const snapshot = await this.firestore
      .collection(this.collectionName)
      .where('email', '==', email)
      .limit(1)
      .get();

    if (snapshot.empty) {
      return null;
    }

    const document = snapshot.docs[0];
    const data = document.data() as UserDocument;

    return UserEntity.create({
      id: document.id,
      email: data.email,
      createdAt: data.createdAt,
    });
  }

  async create(user: UserEntity): Promise<UserEntity> {
    await this.firestore.collection(this.collectionName).doc(user.id).set({
      email: user.email,
      createdAt: user.createdAt,
    });

    return user;
  }
}
