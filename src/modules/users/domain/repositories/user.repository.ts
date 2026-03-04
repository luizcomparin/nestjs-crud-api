import { User } from '../entities/user.entity';

export const USER_REPOSITORY = 'USER_REPOSITORY';

export type UserCreateInput = {
  name: string;
  email: string;
  passwordHash: string;
};

export type UserUpdateInput = Partial<{
  name: string;
  email: string;
  passwordHash: string;
}>;

export interface UserRepository {
  create(input: UserCreateInput): Promise<User>;
  findAll(): Promise<User[]>;
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  update(id: string, input: UserUpdateInput): Promise<User>;
  delete(id: string): Promise<void>;
}
