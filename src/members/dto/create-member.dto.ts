import { IsEmail, IsNotEmpty, IsString, MaxLength } from 'class-validator';

// Pas de champ "status" : un nouveau membre est toujours ACTIVE (valeur par defaut de l'entite)
export class CreateMemberDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  firstName: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  lastName: string;

  @IsEmail()
  @MaxLength(255)
  email: string;
}
