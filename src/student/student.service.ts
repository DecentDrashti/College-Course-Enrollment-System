import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Student } from './entities/student.entity';
import { CreateStudentDto } from './dto/create-student.dto';

@Injectable()
export class StudentService {
    constructor(
        @InjectRepository(Student)
        private studentRepository: Repository<Student>,
    ) { }

    async create(createStudentDto: CreateStudentDto): Promise<Student> {
        const { email } = createStudentDto;

        // Check if student email already exists
        const existingStudent = await this.studentRepository.findOne({ where: { email } });
        if (existingStudent) {
            throw new ConflictException('Student with this email already exists');
        }

        const student = this.studentRepository.create(createStudentDto);
        return await this.studentRepository.save(student);
    }

    async findAll(): Promise<Student[]> {
        return await this.studentRepository.find();
    }

    async findOne(id: number): Promise<Student> {
        const student = await this.studentRepository.findOne({
            where: { id },
            relations: ['enrollments']
        });
        if (!student) {
            throw new NotFoundException(`Student with ID ${id} not found`);
        }
        return student;
    }
}
