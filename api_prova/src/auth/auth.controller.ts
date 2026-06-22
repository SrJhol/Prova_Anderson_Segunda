import {
  Body,
  Controller,
  Inject,
  Post,
  UnauthorizedException,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { firstValueFrom } from 'rxjs';
import { LoginDTO } from './auth.dto';

@ApiTags('Autenticação')
@Controller('auth')
export class AuthController {
  constructor(@Inject('USER_SERVICE') private userClient: ClientProxy) {}

  @Post('login')
  @ApiOperation({ summary: 'Realizar login e obter o token JWT' })
  @ApiResponse({ status: 201, description: 'Login realizado com sucesso' })
  @ApiResponse({ status: 401, description: 'Matrícula ou senha inválida' })
  async login(@Body() loginDto: LoginDTO) {
    try {
      return await firstValueFrom(
        this.userClient.send({ cmd: 'login' }, loginDto),
      );
    } catch {
      throw new UnauthorizedException('Matrícula ou senha inválida');
    }
  }
}
