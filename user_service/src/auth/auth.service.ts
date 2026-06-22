import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/user.service';
import { LoginDto } from '../user/user.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  async login(dto: LoginDto) {
    const user = await this.userService.login(dto);

    const payload = { sub: user.id, matricula: user.matricula };

    return {
      access_token: this.jwtService.sign(payload),
      user,
    };
  }

  async isTokenValid(token: string): Promise<boolean> {
    try {
      const payload = await this.jwtService.verifyAsync<{ sub: number }>(token);
      await this.userService.validateUser(payload.sub);
      return true;
    } catch {
      return false;
    }
  }
}
