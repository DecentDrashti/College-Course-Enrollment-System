import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { CourseService } from './course.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { Course } from './entities/course.entity';
import { AuthGuard } from '@nestjs/passport';

@ApiTags('Courses')
@Controller('courses')
export class CourseController {
    constructor(private readonly courseService: CourseService) { }

    @Post()
    @UseGuards(AuthGuard('jwt'))
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Create a new course (Protected)' })
    @ApiResponse({ status: 201, description: 'Course successfully created', type: Course })
    create(@Body() createCourseDto: CreateCourseDto) {
        return this.courseService.create(createCourseDto);
    }

    @Get()
    @ApiOperation({ summary: 'Fetch all courses' })
    @ApiResponse({ status: 200, description: 'Return all courses', type: [Course] })
    findAll() {
        return this.courseService.findAll();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get course by ID' })
    @ApiResponse({ status: 200, description: 'Return course details', type: Course })
    findOne(@Param('id') id: string) {
        return this.courseService.findOne(+id);
    }
}
