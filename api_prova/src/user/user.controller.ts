import {
  Body,
  Controller,
  Get,
  Headers,
  HttpException,
  HttpStatus,
  Inject,
  Param,
  ParseIntPipe,
  Post,
  UnauthorizedException,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices/client/client-proxy';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { firstValueFrom } from 'rxjs/internal/firstValueFrom';
import { UserDTO } from './user.dto';

@ApiTags('Usuários')
@Controller('user')
export class UserController {
  constructor(@Inject('USER_SERVICE') private userClient: ClientProxy) {}

  @Post('create_user')
  @ApiOperation({ summary: 'Criar um novo usuário' })
  @ApiResponse({ status: 201, description: 'Usuário criado com sucesso' })
  @ApiResponse({ status: 400, description: 'Dados inválidos ou usuário já cadastrado' })
  async create_user(@Body() userDto: UserDTO) {
    const result = await firstValueFrom(
      this.userClient.send({ cmd: 'create_user' }, userDto),
    );

    if (result.error) {
      throw new HttpException(result.error, HttpStatus.BAD_REQUEST);
    }

    return { message: 'Usuario criado com sucesso', data: result };
  }

  @Get()
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Listar todos os usuários' })
  @ApiResponse({ status: 200, description: 'Lista de usuários' })
  @ApiResponse({ status: 401, description: 'Token ausente ou inválido' })
  async findAll(@Headers('authorization') authorization?: string) {
    await this.ensureAuthenticated(authorization);
    return firstValueFrom(this.userClient.send({ cmd: 'find_all_users' }, {}));
  }

  @Get(':id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Consultar um usuário pelo ID' })
  @ApiResponse({ status: 200, description: 'Usuário encontrado' })
  @ApiResponse({ status: 401, description: 'Token ausente ou inválido' })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado' })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
    @Headers('authorization') authorization?: string,
  ) {
    await this.ensureAuthenticated(authorization);
    return firstValueFrom(this.userClient.send({ cmd: 'find_user' }, { id }));
  }

  private async ensureAuthenticated(authorization?: string) {
    const [type, token] = authorization?.split(' ') ?? [];

    if (type !== 'Bearer' || !token) {
      throw new UnauthorizedException('Token não informado');
    }

    const isValid = await firstValueFrom(
      this.userClient.send<boolean>({ cmd: 'validate_token' }, { token }),
    );

    if (!isValid) {
      throw new UnauthorizedException('Token inválido ou expirado');
    }
  }
}
