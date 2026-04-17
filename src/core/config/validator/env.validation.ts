import * as Joi from 'joi';

export const envValidationSchema = Joi.object({
  APP_NAME: Joi.string().trim().default('technical-challenge-backend'),
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test')
    .default('development'),
  PORT: Joi.number().port().default(3000),
  JWT_SECRET: Joi.string().trim().min(16).required(),
  FIREBASE_PROJECT_ID: Joi.string().trim().required(),
  FIREBASE_CLIENT_EMAIL: Joi.string().trim().email().required(),
  FIREBASE_PRIVATE_KEY: Joi.string().trim().required(),
});
