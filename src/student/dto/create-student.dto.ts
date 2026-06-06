import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class CreateStudentDto {
    @ApiProperty({ example: 'Alice Smith' })
    @IsNotEmpty()
    @IsString()
    name: string;

    @ApiProperty({ example: 'alice@example.com' })
    @IsEmail()
    @IsNotEmpty()
    email: string;

    @ApiProperty({ example: 'Computer Science' })
    @IsNotEmpty()
    @IsString()
    department: string;
}
