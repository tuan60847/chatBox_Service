import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateCallDto } from '../dto/create-calls.dto';
import { UpdateCallDto } from '../dto/update-calls.dto';

@Injectable()
export class CallsService {
  constructor(private readonly prisma: PrismaService) {}


  private toPrismaData(data: Record<string, any>) {
    const result = { ...data };
    if (result.conversationId !== undefined && result.conversationId !== null) result.conversationId = BigInt(result.conversationId);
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
    const rows = await this.prisma.call.findMany();
    return this.serialize(rows);
  }

  async findOne(id: string) {
    const item = await this.prisma.call.findUnique({ where: { id: BigInt(id) } });
    if (!item) throw new NotFoundException('Không tìm thấy bản ghi');
    return this.serialize(item);
  }

  async create(dto: CreateCallDto) {
    const created = await this.prisma.call.create({ data: this.toPrismaData(dto as any) as any });
    return this.serialize(created);
  }

  async update(id: string, dto: UpdateCallDto) {
    await this.findOne(id);
    const updated = await this.prisma.call.update({ where: { id: BigInt(id) }, data: this.toPrismaData(dto as any) });
    return this.serialize(updated);
  }

  async remove(id: string) {
    await this.findOne(id);
    const deleted = await this.prisma.call.delete({ where: { id: BigInt(id) } });
    return this.serialize(deleted);
  }
}
