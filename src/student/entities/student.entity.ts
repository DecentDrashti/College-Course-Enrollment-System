import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Enrollment } from '../../enrollment/entities/enrollment.entity';

@Entity('students')
export class Student {
    @ApiProperty({ example: 1, description: 'The unique identifier of the student' })
    @PrimaryGeneratedColumn()
    id: number;

    @ApiProperty({ example: 'Alice Smith', description: 'The name of the student' })
    @Column()
    name: string;

    @ApiProperty({ example: 'alice@example.com', description: 'The email of the student' })
    @Column({ unique: true })
    email: string;

    @ApiProperty({ example: 'Computer Science', description: 'The department of the student' })
    @Column()
    department: string;

    @OneToMany(() => Enrollment, (enrollment) => enrollment.student)
    enrollments: Enrollment[];
}
