import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import * as bcrypt from 'bcrypt';
import { User } from './user';
import { CreateUserDto, LoginDto, UpdateUserDto } from './user.dto';

@Injectable()
export class UserService {
  constructor(@InjectModel(User) private userModel: typeof User) {}

  async create(dto: CreateUserDto) {
    const existing = await this.userModel.findOne({
      where: { cpf: dto.cpf },
    });

    if (existing) {
      throw new ConflictException('CPF já cadastrado');
    }

    const existingMatricula = await this.userModel.findOne({
      where: { matricula: dto.matricula },
    });

    if (existingMatricula) {
      throw new ConflictException('Matrícula já cadastrada');
    }

    const hashedPassword = await bcrypt.hash(dto.senha, 10);

    const user = await this.userModel.create({
      nome: dto.nome,
      cpf: dto.cpf,
      telefone: dto.telefone,
      matricula: dto.matricula,
      senha: hashedPassword,
    });

    return this.sanitizeUser(user);
  }

  /** @deprecated Use create() */
  create_user(user: CreateUserDto) {
    return this.create(user);
  }

  async findAll() {
    const users = await this.userModel.findAll();
    return users.map((user) => this.sanitizeUser(user));
  }

  async findOne(id: number) {
    const user = await this.userModel.findByPk(id);

    if (!user) {
      throw new NotFoundException(`Usuário #${id} não encontrado`);
    }

    return this.sanitizeUser(user);
  }

  async update(id: number, dto: UpdateUserDto) {
    const user = await this.userModel.findByPk(id);

    if (!user) {
      throw new NotFoundException(`Usuário #${id} não encontrado`);
    }

    if (dto.cpf && dto.cpf !== user.cpf) {
      const existing = await this.userModel.findOne({ where: { cpf: dto.cpf } });
      if (existing) {
        throw new ConflictException('CPF já cadastrado');
      }
    }

    if (dto.matricula && dto.matricula !== user.matricula) {
      const existing = await this.userModel.findOne({
        where: { matricula: dto.matricula },
      });
      if (existing) {
        throw new ConflictException('Matrícula já cadastrada');
      }
    }

    const updateData: Partial<User> = { ...dto };

    if (dto.senha) {
      updateData.senha = await bcrypt.hash(dto.senha, 10);
    }

    await user.update(updateData);
    return this.sanitizeUser(user);
  }

  async remove(id: number) {
    const user = await this.userModel.findByPk(id);

    if (!user) {
      throw new NotFoundException(`Usuário #${id} não encontrado`);
    }

    await user.destroy();
    return { message: 'Usuário removido com sucesso' };
  }

  async login(dto: LoginDto) {
    const user = await this.userModel.findOne({
      where: { matricula: dto.matricula },
    });

    if (!user) {
      throw new UnauthorizedException('Matrícula ou senha inválidos');
    }

    const isPasswordValid = await bcrypt.compare(dto.senha, user.senha);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Matrícula ou senha inválidos');
    }

    return this.sanitizeUser(user);
  }

  async validateUser(id: number) {
    const user = await this.userModel.findByPk(id);

    if (!user) {
      throw new UnauthorizedException('Usuário não encontrado');
    }

    return this.sanitizeUser(user);
  }

  private sanitizeUser(user: User) {
    const { senha: _, ...result } = user.toJSON();
    return result;
  }
}
