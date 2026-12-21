import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateMessageAttachmentDto } from '../dto/create-message-attachments.dto';
import { UpdateMessageAttachmentDto } from '../dto/update-message-attachments.dto';

@Injectable()
export class MessageAttachmentsService {
  constructor(private readonly prisma: PrismaService) {}


  private toPrismaData(data: Record<string, any>) {
    const result = { ...data };
    if (result.messageId !== undefined && result.messageId !== null) result.messageId = BigInt(result.messageId);
    if (result.fileSize !== undefined && result.fileSize !== null) result.fileSize = BigInt(result.fileSize);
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
    const rows = await this.prisma.messageAttachment.findMany();
    return this.serialize(rows);
  }

  async findOne(id: string) {
    const item = await this.prisma.messageAttachment.findUnique({ where: { id: BigInt(id) } });
    if (!item) throw new NotFoundException('Không tìm thấy bản ghi');
    return this.serialize(item);
  }

  async create(dto: CreateMessageAttachmentDto) {
    const created = await this.prisma.messageAttachment.create({ data: this.toPrismaData(dto as any) as any });
    return this.serialize(created);
  }

  async update(id: string, dto: UpdateMessageAttachmentDto) {
    await this.findOne(id);
    const updated = await this.prisma.messageAttachment.update({ where: { id: BigInt(id) }, data: this.toPrismaData(dto as any) });
    return this.serialize(updated);
  }

  async remove(id: string) {
    await this.findOne(id);
    const deleted = await this.prisma.messageAttachment.delete({ where: { id: BigInt(id) } });
    return this.serialize(deleted);
  }
}
