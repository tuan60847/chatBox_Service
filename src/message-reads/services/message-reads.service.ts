import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateMessageReadDto } from '../dto/create-message-reads.dto';
import { UpdateMessageReadDto } from '../dto/update-message-reads.dto';

@Injectable()
export class MessageReadsService {
  constructor(private readonly prisma: PrismaService) {}


  private toPrismaData(data: Record<string, any>) {
    const result = { ...data };
    if (result.messageId !== undefined && result.messageId !== null) result.messageId = BigInt(result.messageId);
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
    const rows = await this.prisma.messageRead.findMany();
    return this.serialize(rows);
  }

  async findOne(messageId: string, userId: string) {
    const item = await this.prisma.messageRead.findUnique({ where: { messageId_userId: { messageId: BigInt(messageId), userId: Number(userId) } } });
    if (!item) throw new NotFoundException('Không tìm thấy bản ghi');
    return this.serialize(item);
  }

  async create(dto: CreateMessageReadDto) {
    const created = await this.prisma.messageRead.create({ data: this.toPrismaData(dto as any) as any });
    return this.serialize(created);
  }

  async update(messageId: string, userId: string, dto: UpdateMessageReadDto) {
    await this.findOne(messageId, userId);
    const updated = await this.prisma.messageRead.update({ where: { messageId_userId: { messageId: BigInt(messageId), userId: Number(userId) } }, data: this.toPrismaData(dto as any) });
    return this.serialize(updated);
  }

  async remove(messageId: string, userId: string) {
    await this.findOne(messageId, userId);
    const deleted = await this.prisma.messageRead.delete({ where: { messageId_userId: { messageId: BigInt(messageId), userId: Number(userId) } } });
    return this.serialize(deleted);
  }
}
