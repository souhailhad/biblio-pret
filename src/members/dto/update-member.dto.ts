import { PartialType } from '@nestjs/mapped-types';
import { CreateMemberDto } from './create-member.dto';

// Memes regles que a la creation, mais tous les champs deviennent optionnels
export class UpdateMemberDto extends PartialType(CreateMemberDto) {}
