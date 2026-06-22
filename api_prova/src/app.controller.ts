import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AppService } from './app.service';

@ApiTags('Status')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @ApiOperation({ summary: 'Verificar se a API está em funcionamento' })
  @ApiResponse({ status: 200, description: 'API em funcionamento' })
  getHello(): string {
    return this.appService.getHello();
  }
}
