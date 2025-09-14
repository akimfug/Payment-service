import { Injectable } from '@nestjs/common';
import { NotFoundError } from 'rxjs';
import { PrismaService } from 'src/infra/prisma/prisma.service';

@Injectable()
export class PlanService {
    public constructor (private readonly prismaService: PrismaService) {}

    public async getAll() {
        const plans = await this.prismaService.plan.findMany({
            orderBy: { monthlyPrice: 'asc' },
            select: {
                id: true,
                title: true,
                description: true,
                monthlyPrice: true,
                yearlyPrice: true,
                features: true
            }
        });
        return plans;
    }

    public async getById(id: string) {
        const plan = await this.prismaService.plan.findUnique({
            where: { id },
            select: {
                id: true,
                title: true,
                description: true,
                monthlyPrice: true,
                yearlyPrice: true,
                features: true
            }
        });

        if (!plan) throw new NotFoundError('Plan not found');

        return plan;
    }
}
