import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { AdminService } from './admin.service';
import { CreateAdminDto } from './dto/create-admin.dto';
import { Admin } from './entities/admin.entity';
import { AuthGuard } from '@nestjs/passport';

@ApiTags('Admins')
@Controller('admins')
export class AdminController {
    constructor(private readonly adminService: AdminService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new admin' })
    @ApiResponse({ status: 201, description: 'Admin successfully created', type: Admin })
    create(@Body() createAdminDto: CreateAdminDto) {
        return this.adminService.create(createAdminDto);
    }

    @Get()
    @UseGuards(AuthGuard('jwt'))
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Get all admins (Protected)' })
    @ApiResponse({ status: 200, description: 'Return all admins', type: [Admin] })
    findAll() {
        return this.adminService.findAll();
    }

    @Get(':id')
    @UseGuards(AuthGuard('jwt'))
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Get admin by ID (Protected)' })
    @ApiResponse({ status: 200, description: 'Return admin by id', type: Admin })
    findOne(@Param('id') id: string) {
        return this.adminService.findOne(+id);
    }
}
