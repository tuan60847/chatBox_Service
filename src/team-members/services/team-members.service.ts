import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateTeamMemberDto } from '../dto/create-team-members.dto';
import { UpdateTeamMemberDto } from '../dto/update-team-members.dto';

@Injectable()
export class TeamMembersService {
  constructor(private readonly prisma: PrismaService) {}


  private toPrismaData(data: Record<string, any>) {
    const result = { ...data };
    return result;
  }

  private serialize(value: any): any {
    if (typeof value === 'bigint') return value.toString();
    if (Array.isArray(value)) return value.map((item) => this.serialize(item));
    if (value && typeof value === 'object' && !(value instanceof Date)) {
      return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, this.serialize(item)]));
    }
    return value;
  }

  async findAll() {
    const rows = await this.prisma.teamMember.findMany();
    return this.serialize(rows);
  }

  async findOne(teamId: string, userId: string) {
    const item = await this.prisma.teamMember.findUnique({ where: { teamId_userId: { teamId: Number(teamId), userId: Number(userId) } } });
    if (!item) throw new NotFoundException('Không tìm thấy bản ghi');
    return this.serialize(item);
  }

  async create(dto: CreateTeamMemberDto) {
    const created = await this.prisma.teamMember.create({ data: this.toPrismaData(dto as any) as any });
    return this.serialize(created);
  }

  async update(teamId: string, userId: string, dto: UpdateTeamMemberDto) {
    await this.findOne(teamId, userId);
    const updated = await this.prisma.teamMember.update({ where: { teamId_userId: { teamId: Number(teamId), userId: Number(userId) } }, data: this.toPrismaData(dto as any) });
    return this.serialize(updated);
  }

  async remove(teamId: string, userId: string) {
    await this.findOne(teamId, userId);
    const deleted = await this.prisma.teamMember.delete({ where: { teamId_userId: { teamId: Number(teamId), userId: Number(userId) } } });
    return this.serialize(deleted);
  }
}
