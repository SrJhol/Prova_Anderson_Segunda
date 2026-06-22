import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ example: 'Jhonatan Mendes' })
  @IsString()
  @IsNotEmpty()
  nome!: string;

  @ApiProperty({ example: '12345678901' })
  @IsString()
  @IsNotEmpty()
  cpf!: string;

  @ApiProperty({ example: '43999123456' })
  @IsString()
  @IsNotEmpty()
  telefone!: string;

  @ApiProperty({ example: '2222221' })
  @IsString()
  @IsNotEmpty()
  matricula!: string;

  @ApiProperty({ example: 'jhol123', minLength: 6 })
  @IsString()
  @MinLength(6)
  senha!: string;
}

export class UpdateUserDto extends PartialType(CreateUserDto) {}

export class LoginDto {
  @ApiProperty({ example: '2222221' })
  @IsString()
  @IsNotEmpty()
  matricula!: string;

  @ApiProperty({ example: 'jhol123' })
  @IsString()
  @IsNotEmpty()
  senha!: string;
}

/** @deprecated Use CreateUserDto */
export class UserDTO extends CreateUserDto {}
