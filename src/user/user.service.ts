import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Users } from '../../generated/prisma/client';
@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}
  async getUsers(): Promise<Users[]> {
    const res = await this.prisma.users.findMany();
    return res;
  }
  addUsers() {
    return { code: 0, data: [], message: 'success add users' };
  }
}
