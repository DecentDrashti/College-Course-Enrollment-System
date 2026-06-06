import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { AdminService } from '../admin/admin.service';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
    constructor(
        private adminService: AdminService,
        private jwtService: JwtService,
    ) { }

    async login(loginDto: LoginDto) {
        const { email, password } = loginDto;

        // Find admin by email
        const admin = await this.adminService.findByEmail(email);

        // Verify admin exists and password matches
        if (!admin || !(await bcrypt.compare(password, admin.password))) {
            throw new UnauthorizedException('Invalid credentials');
        }

        // Generate JWT token
        const payload = { sub: admin.id, email: admin.email };
        return {
            access_token: this.jwtService.sign(payload),
            admin: {
                id: admin.id,
                name: admin.name,
                email: admin.email
            }
        };
    }
}
