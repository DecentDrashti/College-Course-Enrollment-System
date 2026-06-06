import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsInt, Min, IsString } from 'class-validator';

export class CreateCourseDto {
    @ApiProperty({ example: 'Introduction to Programming' })
    @IsNotEmpty()
    @IsString()
    course_name: string;

    @ApiProperty({ example: 'CS101' })
    @IsNotEmpty()
    @IsString()
    course_code: string;

    @ApiProperty({ example: 'A beginner course on programming fundamentals' })
    @IsNotEmpty()
    @IsString()
    description: string;

    @ApiProperty({ example: 30 })
    @IsNotEmpty()
    @IsInt()
    @Min(1)
    max_capacity: number;
}
