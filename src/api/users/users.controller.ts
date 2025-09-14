import { Controller, Get } from '@nestjs/common';
import { UsersService } from './users.service';
import { Protected } from 'src/common/decorators/protected.decorator';
import { Authorized } from 'src/common/decorators';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Protected()
  @Get('@me')
  public getMe(@Authorized() id: string) {
      return id
  }
}
