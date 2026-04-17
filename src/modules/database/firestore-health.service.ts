import { FIRESTORE_DB } from '@core/constants/injection-tokens';
import { Inject, Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { Firestore } from 'firebase-admin/firestore';

@Injectable()
export class FirestoreHealthService implements OnModuleInit {
  private readonly logger = new Logger(FirestoreHealthService.name);

  constructor(
    @Inject(FIRESTORE_DB)
    private readonly firestore: Firestore,
  ) {}

  async onModuleInit(): Promise<void> {
    try {
      await this.firestore.collection('_healthcheck').limit(1).get();
      this.logger.log('Firebase Firestore connection verified successfully');
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unknown Firestore error';

      this.logger.error(
        `Unable to connect to Firebase Firestore. Verify that Firestore Database is created in the Firebase project and that the service account credentials belong to the same project. Original error: ${message}`,
      );

      throw error;
    }
  }
}
