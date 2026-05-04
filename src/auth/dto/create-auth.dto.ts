import { IsString } from 'class-validator';

export class CreateAuthDto {
  @IsString()
  nombre!: string;
  @IsString()
  username!: string;
  @IsString()
  password!: string;
}