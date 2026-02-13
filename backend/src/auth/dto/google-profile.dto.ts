import { IsEmail, IsNotEmpty, IsString } from "class-validator";

export class GoogleProfileDto {
  @IsString()
  @IsNotEmpty()
  username: string;

  @IsEmail()
  email: string;
}
