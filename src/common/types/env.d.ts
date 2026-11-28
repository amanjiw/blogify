namespace Nodejs {
  interface ProccessEnv {
    PORT: number;

    DB_HOST: string;
    DB_NAME: string;
    DB_PASSWORD: string;
    DB_PORT: string;
    DB_USERNAME: string;

    //JWT
    OTP_TOKEN_SECRET: string;
    
  }
}
