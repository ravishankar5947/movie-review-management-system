import { IsEmail, IsNotEmpty, MinLength } from "class-validator";

export class LoginRequestDto {
  @IsEmail()
  email!: string;

  @IsNotEmpty()
  password!: string;
}
