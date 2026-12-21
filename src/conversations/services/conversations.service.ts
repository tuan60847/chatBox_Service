import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateConversationDto } from '../dto/create-conversations.dto';
import { UpdateConversationDto } from '../dto/update-conversations.dto';

@Injectable()
export class ConversationsService {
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
    const rows = await this.prisma.conversation.findMany();
    return this.serialize(rows);
  }

  async findOne(id: string) {
    const item = await this.prisma.conversation.findUnique({ where: { id: BigInt(id) } });
    if (!item) throw new NotFoundException('Không tìm thấy bản ghi');
    return this.serialize(item);
  }

  async create(dto: CreateConversationDto) {
    const created = await this.prisma.conversation.create({ data: this.toPrismaData(dto as any) as any });
    return this.serialize(created);
  }

  async update(id: string, dto: UpdateConversationDto) {
    await this.findOne(id);
    const updated = await this.prisma.conversation.update({ where: { id: BigInt(id) }, data: this.toPrismaData(dto as any) });
    return this.serialize(updated);
  }

  async remove(id: string) {
    await this.findOne(id);
    const deleted = await this.prisma.conversation.delete({ where: { id: BigInt(id) } });
    return this.serialize(deleted);
  }
}
