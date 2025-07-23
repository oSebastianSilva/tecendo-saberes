import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { Role } from '@prisma/client';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { UsersService } from 'src/users/users.service';

interface JwtPayload {
  sub: number;
  email: string;
  role: Role;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private configService: ConfigService,
    private usersService: UsersService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.getOrThrow('JWT_SECRET'),
    });
  }

  async validate(payload: JwtPayload) {
    console.log('JWT Payload recebido na estratégia:', payload);
    const user = await this.usersService.find({ id: payload.sub });

    if (!user) {
      console.log(
        'Usuário não encontrado na estratégia JWT para ID:',
        payload.sub,
      );
      throw new UnauthorizedException('Usuário não autenticado.');
    }

    return { id: user.id, email: user.email, role: payload.role };
  }
}
