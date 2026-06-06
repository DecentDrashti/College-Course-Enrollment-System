import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EnrollmentService } from './enrollment.service';
import { EnrollmentController } from './enrollment.controller';
import { Enrollment } from './entities/enrollment.entity';
import { StudentModule } from '../student/student.module';
import { CourseModule } from '../course/course.module';

@Module({
    imports: [
        TypeOrmModule.forFeature([Enrollment]),
        StudentModule,
        CourseModule
    ],
    controllers: [EnrollmentController],
    providers: [EnrollmentService],
})
export class EnrollmentModule { }
