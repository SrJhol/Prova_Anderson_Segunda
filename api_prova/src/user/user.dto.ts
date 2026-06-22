import { ApiProperty } from '@nestjs/swagger';

export class UserDTO {
  @ApiProperty({ example: 'Jhonatan Mendes', description: 'Nome completo do usuário' })
  nome!: string;

  @ApiProperty({ example: '12345678901', description: 'CPF do usuário' })
  cpf!: string;

  @ApiProperty({ example: '43999123456', description: 'Telefone do usuário' })
  telefone!: string;

  @ApiProperty({ example: '2222221', description: 'Matrícula usada no login' })
  matricula!: string;

  @ApiProperty({ example: 'jhol123', minLength: 6, description: 'Senha do usuário' })
  senha!: string;
}
