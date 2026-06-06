import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, Unique, CreateDateColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Student } from '../../student/entities/student.entity';
import { Course } from '../../course/entities/course.entity';

@Entity('enrollments')
@Unique(['student_id', 'course_id']) // Business Rule: Prevent duplicate enrollments at DB level
export class Enrollment {
    @ApiProperty({ example: 1, description: 'The unique identifier of the enrollment' })
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    student_id: number;

    @Column()
    course_id: number;

    @ApiProperty({ description: 'The date and time when the student enrolled' })
    @CreateDateColumn()
    enrolled_at: Date;

    @ManyToOne(() => Student, (student) => student.enrollments)
    @JoinColumn({ name: 'student_id' })
    student: Student;

    @ManyToOne(() => Course, (course) => course.enrollments)
    @JoinColumn({ name: 'course_id' })
    course: Course;
}
