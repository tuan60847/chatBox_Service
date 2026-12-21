import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateMessageDto } from '../dto/create-messages.dto';
import { UpdateMessageDto } from '../dto/update-messages.dto';

@Injectable()
export class MessagesService {
  constructor(private readonly prisma: PrismaService) {}


  private toPrismaData(data: Record<string, any>) {
    const result = { ...data };
    if (result.conversationId !== undefined && result.conversationId !== null) result.conversationId = BigInt(result.conversationId);
    if (result.replyToId !== undefined && result.replyToId !== null) result.replyToId = BigInt(result.replyToId);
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
    const rows = await this.prisma.message.findMany();
    return this.serialize(rows);
  }

  async findOne(id: string) {
    const item = await this.prisma.message.findUnique({ where: { id: BigInt(id) } });
    if (!item) throw new NotFoundException('Không tìm thấy bản ghi');
    return this.serialize(item);
  }

  async create(dto: CreateMessageDto) {
    const created = await this.prisma.message.create({ data: this.toPrismaData(dto as any) as any });
    return this.serialize(created);
  }

  async update(id: string, dto: UpdateMessageDto) {
    await this.findOne(id);
    const updated = await this.prisma.message.update({ where: { id: BigInt(id) }, data: this.toPrismaData(dto as any) });
    return this.serialize(updated);
  }

  async remove(id: string) {
    await this.findOne(id);
    const deleted = await this.prisma.message.delete({ where: { id: BigInt(id) } });
    return this.serialize(deleted);
  }
}
