import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('admins')
export class Admin {
    @ApiProperty({ example: 1, description: 'The unique identifier of the admin' })
    @PrimaryGeneratedColumn()
    id: number;

    @ApiProperty({ example: 'John Doe', description: 'The name of the admin' })
    @Column()
    name: string;

    @ApiProperty({ example: 'admin@college.edu', description: 'The email of the admin' })
    @Column({ unique: true })
    email: string;

    @Column({ select: false }) // Password should not be returned by default for security
    password: string;
}
