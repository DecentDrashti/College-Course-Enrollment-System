import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsInt } from 'class-validator';

export class CreateEnrollmentDto {
    @ApiProperty({ example: 1, description: 'The ID of the student' })
    @IsNotEmpty()
    @IsInt()
    student_id: number;

    @ApiProperty({ example: 1, description: 'The ID of the course' })
    @IsNotEmpty()
    @IsInt()
    course_id: number;
}
