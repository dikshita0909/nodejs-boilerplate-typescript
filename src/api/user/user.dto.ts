import { IsDefined, IsNotEmpty, IsString } from "class-validator";

export class SignUpUserPayload {
  @IsString()
  @IsDefined()
  @IsNotEmpty()
  name: string | undefined;

  @IsString()
  @IsDefined()
  @IsNotEmpty()
  email: string | undefined;

  @IsString()
  @IsDefined()
  @IsNotEmpty()
  password: string | undefined;
}

export class SignInUserPayload {
  @IsString()
  @IsDefined()
  @IsNotEmpty()
  email: string | undefined;

  @IsString()
  @IsDefined()
  @IsNotEmpty()
  password: string | undefined;
}

export class UpdateUserProfilePayload {
  name?: string | undefined;
}
