import {
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  USER_REPOSITORY,
  UserRepository,
} from '../../domain/repositories/user.repository';
import { User } from '../../domain/entities/user.entity';
import { UpdateUserDto } from '../dtos/update-user.dto';
import {
  PASSWORD_HASHER,
  PasswordHasher,
} from '../../../../shared/domain/services/password-hasher';

@Injectable()
export class UpdateUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepository,
    @Inject(PASSWORD_HASHER)
    private readonly passwordHasher: PasswordHasher,
  ) {}

  async execute(id: string, input: UpdateUserDto): Promise<User> {
    const existingUser = await this.userRepository.findById(id);
    if (!existingUser) {
      throw new NotFoundException('User not found');
    }

    if (input.email && input.email !== existingUser.email) {
      const userWithEmail = await this.userRepository.findByEmail(input.email);
      if (userWithEmail && userWithEmail.id !== existingUser.id) {
        throw new ConflictException('Email already registered');
      }
    }

    const passwordHash = input.password
      ? await this.passwordHasher.hash(input.password)
      : undefined;

    return this.userRepository.update(id, {
      name: input.name,
      email: input.email,
      passwordHash,
    });
  }
}
