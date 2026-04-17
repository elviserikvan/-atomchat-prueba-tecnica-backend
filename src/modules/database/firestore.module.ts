import { FIRESTORE_DB } from '@core/constants/injection-tokens';
import { ConfigService } from '@nestjs/config';
import { Global, Module } from '@nestjs/common';
import * as admin from 'firebase-admin';
import { Firestore } from 'firebase-admin/firestore';
import { FirestoreHealthService } from './firestore-health.service';

@Global()
@Module({
  providers: [
    {
      provide: FIRESTORE_DB,
      inject: [ConfigService],
      useFactory: (configService: ConfigService): Firestore => {
        const projectId = configService.get<string>('firebaseProjectId');
        const clientEmail = configService.get<string>('firebaseClientEmail');
        const privateKey = configService.get<string>('firebasePrivateKey');

        if (!admin.apps.length) {
          admin.initializeApp({
            credential: admin.credential.cert({
              projectId,
              clientEmail,
              privateKey,
            }),
          });
        }

        return admin.firestore();
      },
    },
    FirestoreHealthService,
  ],
  exports: [FIRESTORE_DB],
})
export class FirestoreModule {}
