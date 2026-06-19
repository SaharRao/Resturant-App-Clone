import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('menu_items') // Database mein table ka naam 'menu_items' hoga
export class Menu {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  description: string;

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @Column({ nullable: true })
  image: string; // Isme hum image ka URL ya naam store karenge frontend ke liye

  @Column({ default: true })
  isAvailable: boolean; // Kya item abhi restaurant mein available hai ya nahi
}