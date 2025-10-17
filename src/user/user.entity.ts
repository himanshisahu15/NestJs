import { Exclude } from 'class-transformer';
import { Order } from 'src/order/order.entity';
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ default: 'user' })
  role: string;

  @Column()
  age: number;

  @OneToMany(() => Order, (order) => order.user)
  orders: Order[];
}
