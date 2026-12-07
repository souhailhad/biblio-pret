import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Book } from '../books/book.entity';
import { Member } from '../members/member.entity';

@Entity()
export class Loan {
  @PrimaryGeneratedColumn()
  id: number;

  // Cree la cle etrangere bookId vers la table book
  @ManyToOne(() => Book, { nullable: false })
  book: Book;

  // Cree la cle etrangere memberId vers la table member
  @ManyToOne(() => Member, { nullable: false })
  member: Member;

  // Rempli automatiquement a la creation de l'emprunt
  @CreateDateColumn({ type: 'datetime' })
  borrowedAt: Date;

  @Column({ type: 'datetime' })
  dueDate: Date;

  // Vide (NULL) tant que le livre n'est pas rendu
  @Column({ type: 'datetime', nullable: true })
  returnedAt: Date | null;

  // Penalite en euros, 0 par defaut.
  // MySQL renvoie les DECIMAL sous forme de texte : on les convertit en nombre.
  @Column({
    type: 'decimal',
    precision: 5,
    scale: 2,
    default: 0,
    transformer: {
      to: (value: number) => value,
      from: (value: string) => (value === null ? null : parseFloat(value)),
    },
  })
  penalty: number;
}
