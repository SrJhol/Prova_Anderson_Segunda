import { ApiProperty } from '@nestjs/swagger';

export class LoginDTO {
  @ApiProperty({ example: '2222221', description: 'Matrícula do usuário' })
  matricula!: string;

  @ApiProperty({ example: 'jhol123', description: 'Senha do usuário' })
  senha!: string;
}
