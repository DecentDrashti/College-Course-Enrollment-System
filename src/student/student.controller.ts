import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { StudentService } from './student.service';
import { CreateStudentDto } from './dto/create-student.dto';
import { Student } from './entities/student.entity';
import { AuthGuard } from '@nestjs/passport';

@ApiTags('Students')
@Controller('students')
export class StudentController {
    constructor(private readonly studentService: StudentService) { }

    @Post()
    @ApiOperation({ summary: 'Register a new student profile' })
    @ApiResponse({ status: 201, description: 'Student successfully registered', type: Student })
    create(@Body() createStudentDto: CreateStudentDto) {
        return this.studentService.create(createStudentDto);
    }

    @Get()
    @UseGuards(AuthGuard('jwt'))
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Fetch all students (Protected)' })
    @ApiResponse({ status: 200, description: 'Return all students', type: [Student] })
    findAll() {
        return this.studentService.findAll();
    }

    @Get(':id')
    @UseGuards(AuthGuard('jwt'))
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Get student by ID (Protected)' })
    @ApiResponse({ status: 200, description: 'Return student details', type: Student })
    findOne(@Param('id') id: string) {
        return this.studentService.findOne(+id);
    }
}
