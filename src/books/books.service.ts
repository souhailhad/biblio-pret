import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Book } from './book.entity';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Injectable()
export class BooksService {
  constructor(
    @InjectRepository(Book)
    private readonly booksRepository: Repository<Book>,
  ) {}

  async create(dto: CreateBookDto): Promise<Book> {
    await this.ensureIsbnIsFree(dto.isbn);

    // A la creation, tous les exemplaires sont disponibles
    const book = this.booksRepository.create({
      ...dto,
      availableCopies: dto.totalCopies,
    });
    return this.booksRepository.save(book);
  }

  findAll(): Promise<Book[]> {
    return this.booksRepository.find();
  }

  async findOne(id: number): Promise<Book> {
    const book = await this.booksRepository.findOneBy({ id });
    if (!book) {
      throw new NotFoundException(`Book ${id} not found`);
    }
    return book;
  }

  async update(id: number, dto: UpdateBookDto): Promise<Book> {
    const book = await this.findOne(id);

    if (dto.isbn !== undefined && dto.isbn !== book.isbn) {
      await this.ensureIsbnIsFree(dto.isbn);
    }

    // Si le total change, on garde le stock disponible coherent
    if (dto.totalCopies !== undefined) {
      const newAvailable =
        book.availableCopies + (dto.totalCopies - book.totalCopies);
      if (newAvailable < 0) {
        throw new ConflictException(
          'totalCopies is lower than the number of copies currently borrowed',
        );
      }
      book.availableCopies = newAvailable;
    }

    Object.assign(book, dto);
    return this.booksRepository.save(book);
  }

  async remove(id: number): Promise<void> {
    const book = await this.findOne(id);
    await this.booksRepository.remove(book);
  }

  private async ensureIsbnIsFree(isbn: string): Promise<void> {
    const existing = await this.booksRepository.findOneBy({ isbn });
    if (existing) {
      throw new ConflictException(`A book with ISBN ${isbn} already exists`);
    }
  }
}
