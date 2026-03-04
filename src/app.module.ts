import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './modules/users/users.module';
import { AuthModule } from './modules/auth/auth.module';
import { LoggingModule } from './modules/logging/logging.module';
import { HealthController } from './modules/health/presentation/health.controller';
import { UserOrmEntity } from './modules/users/infrastructure/typeorm/entities/user.orm-entity';
import { buildEnvValidationSchema } from './config/env.validation';
import { GlobalExceptionFilter } from './shared/presentation/filters/global-exception.filter';
import { ResponseTransformInterceptor } from './shared/presentation/interceptors/response-transform.interceptor';
import { RequestLoggingInterceptor } from './shared/presentation/interceptors/request-logging.interceptor';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: buildEnvValidationSchema(),
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.getOrThrow<string>('POSTGRES_HOST'),
        port: configService.getOrThrow<number>('POSTGRES_PORT'),
        username: configService.getOrThrow<string>('POSTGRES_USER'),
        password: configService.getOrThrow<string>('POSTGRES_PASSWORD'),
        database: configService.getOrThrow<string>('POSTGRES_DB'),
        entities: [UserOrmEntity],
        synchronize: false,
        migrationsRun: false,
      }),
    }),
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: configService.getOrThrow<string>('MONGO_URI'),
      }),
    }),
    UsersModule,
    AuthModule,
    LoggingModule,
  ],
  controllers: [HealthController],
  providers: [
    GlobalExceptionFilter,
    ResponseTransformInterceptor,
    RequestLoggingInterceptor,
  ],
})
export class AppModule {}
