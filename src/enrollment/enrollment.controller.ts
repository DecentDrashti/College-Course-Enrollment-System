import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { EnrollmentService } from './enrollment.service';
import { CreateEnrollmentDto } from './dto/create-enrollment.dto';
import { Enrollment } from './entities/enrollment.entity';
import { AuthGuard } from '@nestjs/passport';

@ApiTags('Enrollments')
@Controller('enrollments')
export class EnrollmentController {
    constructor(private readonly enrollmentService: EnrollmentService) { }

    @Post()
    @ApiOperation({ summary: 'Enroll a student into a course' })
    @ApiResponse({ status: 201, description: 'Student successfully enrolled', type: Enrollment })
    @ApiResponse({ status: 400, description: 'Bad Request (Capacity reached, etc.)' })
    @ApiResponse({ status: 404, description: 'Not Found (Student or Course)' })
    @ApiResponse({ status: 409, description: 'Conflict (Already enrolled)' })
    enroll(@Body() createEnrollmentDto: CreateEnrollmentDto) {
        return this.enrollmentService.enroll(createEnrollmentDto);
    }

    @Get()
    @UseGuards(AuthGuard('jwt'))
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Fetch all enrollments (Protected)' })
    @ApiResponse({ status: 200, description: 'Return all enrollments', type: [Enrollment] })
    findAll() {
        return this.enrollmentService.findAll();
    }
}
