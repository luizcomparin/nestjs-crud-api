import { Module } from '@nestjs/common';
import { PASSWORD_HASHER } from './domain/services/password-hasher';
import { PasswordHasherBcryptService } from './infrastructure/security/password-hasher-bcrypt.service';

@Module({
  providers: [
    {
      provide: PASSWORD_HASHER,
      useClass: PasswordHasherBcryptService,
    },
  ],
  exports: [PASSWORD_HASHER],
})
export class SharedModule {}
