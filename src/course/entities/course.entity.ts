import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Enrollment } from '../../enrollment/entities/enrollment.entity';

@Entity('courses')
export class Course {
    @ApiProperty({ example: 1, description: 'The unique identifier of the course' })
    @PrimaryGeneratedColumn()
    id: number;

    @ApiProperty({ example: 'Introduction to Programming', description: 'The name of the course' })
    @Column()
    course_name: string;

    @ApiProperty({ example: 'CS101', description: 'The unique course code' })
    @Column({ unique: true })
    course_code: string;

    @ApiProperty({ example: 'A beginner course on programming fundamentals', description: 'Description of the course' })
    @Column('text')
    description: string;

    @ApiProperty({ example: 30, description: 'Maximum number of students that can enroll' })
    @Column()
    max_capacity: number;

    @OneToMany(() => Enrollment, (enrollment) => enrollment.course)
    enrollments: Enrollment[];
}
