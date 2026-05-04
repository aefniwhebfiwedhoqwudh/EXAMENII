import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';


@Entity('users')
export class User {
  @PrimaryGeneratedColumn() 
  id!: number;
  @Column('text')
  nombre!: string;

  @Column('text', { unique: true })
  username!: string;

  @Column('text', { select: false }) 
  password!: string;

  @Column('text', { 
    default: 'USER' 
  })
  role!: string;}    