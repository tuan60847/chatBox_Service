import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateConversationMemberDto } from '../dto/create-conversation-members.dto';
import { UpdateConversationMemberDto } from '../dto/update-conversation-members.dto';

@Injectable()
export class ConversationMembersService {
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
    const rows = await this.prisma.conversationMember.findMany();
    return this.serialize(rows);
  }

  async findOne(conversationId: string, userId: string) {
    const item = await this.prisma.conversationMember.findUnique({ where: { conversationId_userId: { conversationId: BigInt(conversationId), userId: Number(userId) } } });
    if (!item) throw new NotFoundException('Không tìm thấy bản ghi');
    return this.serialize(item);
  }

  async create(dto: CreateConversationMemberDto) {
    const created = await this.prisma.conversationMember.create({ data: this.toPrismaData(dto as any) as any });
    return this.serialize(created);
  }

  async update(conversationId: string, userId: string, dto: UpdateConversationMemberDto) {
    await this.findOne(conversationId, userId);
    const updated = await this.prisma.conversationMember.update({ where: { conversationId_userId: { conversationId: BigInt(conversationId), userId: Number(userId) } }, data: this.toPrismaData(dto as any) });
    return this.serialize(updated);
  }

  async remove(conversationId: string, userId: string) {
    await this.findOne(conversationId, userId);
    const deleted = await this.prisma.conversationMember.delete({ where: { conversationId_userId: { conversationId: BigInt(conversationId), userId: Number(userId) } } });
    return this.serialize(deleted);
  }
}
