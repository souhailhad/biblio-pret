import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateMemberDto } from './dto/create-member.dto';
import { UpdateMemberDto } from './dto/update-member.dto';
import { Member } from './member.entity';

@Injectable()
export class MembersService {
  constructor(
    @InjectRepository(Member)
    private readonly membersRepository: Repository<Member>,
  ) {}

  async create(dto: CreateMemberDto): Promise<Member> {
    await this.ensureEmailIsFree(dto.email);

    // Le statut n'est pas fourni : MySQL applique la valeur par defaut ACTIVE
    const member = this.membersRepository.create(dto);
    return this.membersRepository.save(member);
  }

  findAll(): Promise<Member[]> {
    return this.membersRepository.find();
  }

  async findOne(id: number): Promise<Member> {
    const member = await this.membersRepository.findOneBy({ id });
    if (!member) {
      throw new NotFoundException(`Member ${id} not found`);
    }
    return member;
  }

  async update(id: number, dto: UpdateMemberDto): Promise<Member> {
    const member = await this.findOne(id);

    if (dto.email !== undefined && dto.email !== member.email) {
      await this.ensureEmailIsFree(dto.email);
    }

    Object.assign(member, dto);
    return this.membersRepository.save(member);
  }

  async remove(id: number): Promise<void> {
    const member = await this.findOne(id);
    await this.membersRepository.remove(member);
  }

  private async ensureEmailIsFree(email: string): Promise<void> {
    const existing = await this.membersRepository.findOneBy({ email });
    if (existing) {
      throw new ConflictException(`A member with email ${email} already exists`);
    }
  }
}
