export type IConfiguration = {
  appName: string | undefined;
  nodeEnv: string | undefined;
  port: number | undefined;
  firebaseProjectId: string | undefined;
  firebaseClientEmail: string | undefined;
  firebasePrivateKey: string | undefined;
  jwtSecret: string | undefined;
};

export default (): IConfiguration => ({
  appName: process.env.APP_NAME,
  nodeEnv: process.env.NODE_ENV,
  port: parseInt(process.env.PORT || '3000', 10),
  firebaseProjectId: process.env.FIREBASE_PROJECT_ID,
  firebaseClientEmail: process.env.FIREBASE_CLIENT_EMAIL,
  firebasePrivateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  jwtSecret: process.env.JWT_SECRET,
});
