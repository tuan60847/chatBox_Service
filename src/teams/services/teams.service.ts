import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateTeamDto } from '../dto/create-teams.dto';
import { UpdateTeamDto } from '../dto/update-teams.dto';

@Injectable()
export class TeamsService {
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
    const rows = await this.prisma.team.findMany();
    return this.serialize(rows);
  }

  async findOne(id: string) {
    const item = await this.prisma.team.findUnique({ where: { id: Number(id) } });
    if (!item) throw new NotFoundException('Không tìm thấy bản ghi');
    return this.serialize(item);
  }

  async create(dto: CreateTeamDto) {
    const created = await this.prisma.team.create({ data: this.toPrismaData(dto as any) as any });
    return this.serialize(created);
  }

  async update(id: string, dto: UpdateTeamDto) {
    await this.findOne(id);
    const updated = await this.prisma.team.update({ where: { id: Number(id) }, data: this.toPrismaData(dto as any) });
    return this.serialize(updated);
  }

  async remove(id: string) {
    await this.findOne(id);
    const deleted = await this.prisma.team.delete({ where: { id: Number(id) } });
    return this.serialize(deleted);
  }
}
