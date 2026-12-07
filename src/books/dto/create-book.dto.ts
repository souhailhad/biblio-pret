import { IsInt, IsNotEmpty, IsString, Matches, MaxLength, Min } from 'class-validator';

export class CreateBookDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  title: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  author: string;

  // Exactement 13 chiffres
  @Matches(/^\d{13}$/, { message: 'isbn must contain exactly 13 digits' })
  isbn: string;

  @IsInt()
  @Min(1)
  totalCopies: number;
}
