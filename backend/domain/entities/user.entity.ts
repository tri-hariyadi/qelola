import { ValidationError } from '@domain/errors/app-error';

interface UserProps {
  uid: string;
  email: string;
  fullName: string;
  createdAt: Date;
}

interface NewUserProps extends Omit<UserProps, 'createdAt'> {
  createdAt?: Date;
}

class User {
  private constructor(private readonly props: UserProps) {}

  static create(props: NewUserProps): User {
    if (!props.uid) throw new ValidationError({ message: 'User requires a uid' });
    if (!props.email?.includes('@')) {
      throw new ValidationError({ message: 'User requires a valid email' });
    }

    return new User({
      uid: props.uid,
      email: props.email,
      fullName: props.fullName,
      createdAt: props.createdAt ?? new Date(),
    });
  }

  updateFullName(name: string): void {
    const trimmed = name.trim();
    if (trimmed.length === 0) throw new ValidationError({ message: 'Display name cannot be empty' });
    this.props.fullName = trimmed;
  }

  get uid() {
    return this.props.uid;
  }

  get email() {
    return this.props.email;
  }

  get fullName() {
    return this.props.fullName;
  }

  get createdAt() {
    return this.props.createdAt;
  }

  toSnapshot(): UserProps {
    return { ...this.props };
  }
}

export default User;
