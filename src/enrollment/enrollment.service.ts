import { Injectable, BadRequestException, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Enrollment } from './entities/enrollment.entity';
import { CreateEnrollmentDto } from './dto/create-enrollment.dto';
import { StudentService } from '../student/student.service';
import { CourseService } from '../course/course.service';

@Injectable()
export class EnrollmentService {
    constructor(
        @InjectRepository(Enrollment)
        private enrollmentRepository: Repository<Enrollment>,
        private studentService: StudentService,
        private courseService: CourseService,
    ) { }

    async enroll(createEnrollmentDto: CreateEnrollmentDto): Promise<Enrollment> {
        const { student_id, course_id } = createEnrollmentDto;

        // 1. Verify Student exists
        const student = await this.studentService.findOne(student_id);
        if (!student) {
            throw new NotFoundException(`Student with ID ${student_id} not found`);
        }

        // 2. Verify Course exists
        const course = await this.courseService.findOne(course_id);
        if (!course) {
            throw new NotFoundException(`Course with ID ${course_id} not found`);
        }

        // 3. Prevent duplicate enrollments
        const existingEnrollment = await this.enrollmentRepository.findOne({
            where: { student_id, course_id },
        });
        if (existingEnrollment) {
            throw new ConflictException('Student is already enrolled in this course');
        }

        // 4. Prevent over-capacity enrollments
        // Count current enrollments for this course
        const enrollmentCount = await this.enrollmentRepository.count({
            where: { course_id },
        });

        if (enrollmentCount >= course.max_capacity) {
            throw new BadRequestException('Course capacity has been reached');
        }

        // 5. Create enrollment
        const enrollment = this.enrollmentRepository.create({
            student_id,
            course_id,
        });

        return await this.enrollmentRepository.save(enrollment);
    }

    async findAll(): Promise<Enrollment[]> {
        return await this.enrollmentRepository.find({
            relations: ['student', 'course'],
        });
    }
}
