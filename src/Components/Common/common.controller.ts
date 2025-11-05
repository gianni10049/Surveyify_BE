
import { Controller, Get } from '@nestjs/common';

@Controller()
export class CommonController {
  @Get()
  findAll(): string {
    return 'Hi!';
  }
}
