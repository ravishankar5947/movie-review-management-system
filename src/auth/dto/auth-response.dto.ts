export class AuthResponseDto {
  message!: string;
  access_token!: string;
  role!: string;
}

export class UserInfoResponseDto {
  id!: number;
  username!: string;
  email!: string;
  role!: string;
  status!: string;
}

export class LogoutResponseDto {
  message!: string;
}
