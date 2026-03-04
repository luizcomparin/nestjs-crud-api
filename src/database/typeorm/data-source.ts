import 'dotenv/config';
import { DataSource } from 'typeorm';
import { UserOrmEntity } from '../../modules/users/infrastructure/typeorm/entities/user.orm-entity';

const port = Number(process.env.POSTGRES_PORT ?? 5432);

export default new DataSource({
  type: 'postgres',
  host: process.env.POSTGRES_HOST,
  port,
  username: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,
  entities: [UserOrmEntity],
  migrations: ['src/database/migrations/*.ts', 'dist/database/migrations/*.js'],
  synchronize: false,
});
