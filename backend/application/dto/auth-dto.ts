export interface RegisterInput {
  email: string;
  password: string;
  firstName: string;
  lastName?: string;
}

export interface ILoginInput {
  email: string;
  password: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface UserDTO {
  uid: string;
  email: string;
  fullName: string | null;
}

export function toUserDTO(user: { uid: string; email: string; fullName: string | null }): UserDTO {
  return { uid: user.uid, email: user.email, fullName: user.fullName };
}
