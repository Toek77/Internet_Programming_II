import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Receipt {
  @PrimaryGeneratedColumn()
  receiptId: string;

  @Column()
  name: string;

  @Column('decimal')
  price: number;

  @Column()
  issuedAt: Date;
}
