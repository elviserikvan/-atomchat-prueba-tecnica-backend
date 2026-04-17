import configuration from '@core/config/IConfig/configuration';
import { envValidationSchema } from '@core/config/validator/env.validation';
import { AuthModule } from '@modules/auth/auth.module';
import { FirestoreModule } from '@modules/database/firestore.module';
import { TasksModule } from '@modules/tasks/tasks.module';
import { UsersModule } from '@modules/users/users.module';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { LoggerModule } from 'nestjs-pino';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: '.env',
      load: [configuration],
      isGlobal: true,
      validationSchema: envValidationSchema,
      validationOptions: {
        abortEarly: false,
      },
    }),
    FirestoreModule,
    AuthModule,
    UsersModule,
    TasksModule,
    LoggerModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: () => ({
        pinoHttp: process.env.NODE_ENV === 'production'
          ? {}
          : {
              transport: {
                target: 'pino-pretty',
                options: {
                  colorize: true,
                  translateTime: 'SYS:standard',
                  singleLine: true,
                },
              },
            },
      }),
    }),
  ],
})
export class AppModule { }
