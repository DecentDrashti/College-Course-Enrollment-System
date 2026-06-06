import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Admin } from './entities/admin.entity';
import { CreateAdminDto } from './dto/create-admin.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AdminService {
    constructor(
        @InjectRepository(Admin)
        private adminRepository: Repository<Admin>,
    ) { }

    async create(createAdminDto: CreateAdminDto): Promise<Admin> {
        const { email, password, name } = createAdminDto;

        // Check if admin already exists
        const existingAdmin = await this.adminRepository.findOne({ where: { email } });
        if (existingAdmin) {
            throw new ConflictException('Admin with this email already exists');
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        const admin = this.adminRepository.create({
            name,
            email,
            password: hashedPassword,
        });

        return await this.adminRepository.save(admin);
    }

    async findAll(): Promise<Admin[]> {
        return await this.adminRepository.find();
    }

    async findByEmail(email: string): Promise<Admin | null> {
        return await this.adminRepository.findOne({
            where: { email },
            select: ['id', 'name', 'email', 'password'] // Explicitly include password for auth
        });
    }

    async findOne(id: number): Promise<Admin> {
        const admin = await this.adminRepository.findOne({ where: { id } });
        if (!admin) {
            throw new NotFoundException(`Admin with ID ${id} not found`);
        }
        return admin;
    }
}
