import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Book {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 150 })
  title: string;

  @Column({ type: 'varchar', length: 100 })
  author: string;

  // 13 chiffres, unique
  @Column({ type: 'varchar', length: 13, unique: true })
  isbn: string;

  @Column({ type: 'int' })
  totalCopies: number;

  @Column({ type: 'int' })
  availableCopies: number;
}
