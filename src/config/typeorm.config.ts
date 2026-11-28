import { TypeOrmModuleOptions } from "@nestjs/typeorm";

export const TypeOrmConfig = (): TypeOrmModuleOptions => {
  const { DB_HOST, DB_NAME, DB_PASSWORD, DB_PORT, DB_USERNAME } = process.env;

  console.log(DB_HOST, DB_NAME, DB_PASSWORD, DB_PORT, DB_USERNAME);

  return {
    type: "postgres",
    host: DB_HOST,
    username: DB_USERNAME,
    password: DB_PASSWORD,
    database: DB_NAME,
    port: parseInt(DB_PORT as any),
    autoLoadEntities: false,
    entities: [
      "dist/**/**/**/*.entity{.ts,.js}",
      "dist/**/**/*.entity{.ts,.js}"
    ],
    synchronize: true,
  };
};
