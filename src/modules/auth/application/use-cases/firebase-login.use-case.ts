import { FIRESTORE_DB } from '@core/constants/injection-tokens';
import { CreateUserUseCase } from '@modules/users/application/use-cases/create-user.use-case';
import { FindUserByEmailUseCase } from '@modules/users/application/use-cases/find-user-by-email.use-case';
import {
  Inject,
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as admin from 'firebase-admin';
import { Firestore } from 'firebase-admin/firestore';

@Injectable()
export class FirebaseLoginUseCase {
  constructor(
    private readonly findUserByEmailUseCase: FindUserByEmailUseCase,
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly jwtService: JwtService,
    @Inject(FIRESTORE_DB)
    private readonly firestore: Firestore,
  ) {}

  /**
   * Execute the Firebase login process
   * @param {string} idToken The Firebase ID token to verify
   * @returns {Promise<{exists: boolean, created: boolean, accessToken: string, expiresIn: number, expiresAt: string, user: {id: string, email: string, createdAt: string}>>}
   * @throws {UnauthorizedException} If the Firebase token is invalid
   * @throws {InternalServerErrorException} If the Firebase user data could not be synced
   */
  async execute(idToken: string) {
    let decodedToken: admin.auth.DecodedIdToken;

    try {
      decodedToken = await admin.auth().verifyIdToken(idToken);
    } catch {
      throw new UnauthorizedException('Invalid Firebase token');
    }

    const email = decodedToken.email?.trim().toLowerCase();

    if (!email) {
      throw new UnauthorizedException(
        'Firebase token does not include an email',
      );
    }

    let user = await this.findUserByEmailUseCase.execute(email);
    let created = false;

    if (!user) {
      user = await this.createUserUseCase.execute(email);
      created = true;
    }

    try {
      await this.firestore
        .collection('users')
        .doc(user.id)
        .set(
          {
            firebaseUid: decodedToken.uid,
            authProviders: admin.firestore.FieldValue.arrayUnion('firebase'),
            updatedAt: new Date().toISOString(),
          },
          { merge: true },
        );
    } catch {
      throw new InternalServerErrorException(
        'Failed to sync Firebase user data',
      );
    }

    const accessToken = await this.jwtService.signAsync({
      sub: user.id,
      email: user.email,
    });

    return {
      exists: !created,
      created,
      accessToken,
      expiresIn: 3600,
      expiresAt: new Date(Date.now() + 3600 * 1000).toISOString(),
      user: {
        id: user.id,
        email: user.email,
        createdAt: user.createdAt,
      },
    };
  }
}
