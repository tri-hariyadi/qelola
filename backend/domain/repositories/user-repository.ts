import User from '@domain/entities/user.entity';

export interface UserRepository {
  findByUid(uid: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  save(user: User): Promise<void>;
}
