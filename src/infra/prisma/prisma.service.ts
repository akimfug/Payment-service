import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
    private readonly logger = new Logger(PrismaService.name)

    public async onModuleInit() {
        this.logger.log('initialize database connection...')

        try {
            await this.$connect();

            this.logger.log('database connection established')
        } catch (error) {
            this.logger.error('Error initializing database connection ', error)
        }
    }

    public async onModuleDestroy() {
        this.logger.log('disconnecting from database...')

        try {
            await this.$disconnect();

            this.logger.log('database connection closed')
        } catch (error) {
            this.logger.error('Error closing database connection ', error)
        }
    }
}