import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { UsersService } from 'src/users/users.service';

type PendingRequestWithUser = Prisma.PasswordResetRequestGetPayload<{
  include: {
    user: {
      select: {
        name: true;
        email: true;
      };
    };
  };
}>;

@Injectable()
export class PasswordResetService {
  constructor(
    private prisma: PrismaService,
    private usersService: UsersService,
  ) {}

  async createRequest(email: string) {
    const user = await this.usersService.findByEmailWithPassword(email);
    if (!user) {
      return {
        message:
          'Se um usuário com este email existir, uma notificação foi enviada ao administrador.',
      };
    }

    await this.prisma.passwordResetRequest.create({
      data: {
        userId: user.id,
        status: 'PENDENTE',
      },
    });

    return {
      message: 'Uma notificação foi enviada ao administrador para análise.',
    };
  }

  async findAllPending(): Promise<PendingRequestWithUser[]> {
    return await this.prisma.passwordResetRequest.findMany({
      where: { status: 'PENDENTE' },
      include: { user: { select: { name: true, email: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async completeRequest(id: number) {
    return this.prisma.passwordResetRequest.update({
      where: { id },
      data: { status: 'CONCLUIDO' },
    });
  }
}
