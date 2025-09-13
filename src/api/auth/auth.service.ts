import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from '../../infra/prisma/prisma.service';
import { RegisterDto } from './dto';
import { hash } from 'argon2';
import { User } from '@prisma/client';

@Injectable()
export class AuthService {
    public constructor(private readonly prisma: PrismaService) {}

    public async register(registerDto: RegisterDto) {
        const { name, email, password } = registerDto;

        const exists = await this.prisma.user.findUnique({
            where: { email },
        });

        if (exists) {
            throw new ConflictException('User already exists');
        }

        const hashedPassword = await hash(password);

        const user = await this.prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword
            },
        });

        return user;
    }

    private async generateTokens(user: User) {
        
    }
}

