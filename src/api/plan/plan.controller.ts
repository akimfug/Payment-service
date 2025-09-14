import { Controller, Get, Param } from '@nestjs/common';
import { PlanService } from './plan.service';

@Controller('plan')
export class PlanController {
  constructor(private readonly planService: PlanService) {}

  @Get('')
  public async getAll() {
    return await this.planService.getAll();
  }

  @Get(':id')
  public async getById(@Param('id') id: string) {
    return await this.planService.getById(id);
  }
}
