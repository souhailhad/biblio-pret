import { PartialType } from '@nestjs/mapped-types';
import { CreateBookDto } from './create-book.dto';

// Memes regles que a la creation, mais tous les champs deviennent optionnels
export class UpdateBookDto extends PartialType(CreateBookDto) {}
