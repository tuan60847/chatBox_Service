import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateCallParticipantDto } from '../dto/create-call-participants.dto';
import { UpdateCallParticipantDto } from '../dto/update-call-participants.dto';

@Injectable()
export class CallParticipantsService {
  constructor(private readonly prisma: PrismaService) {}


  private toPrismaData(data: Record<string, any>) {
    const result = { ...data };
    if (result.callId !== undefined && result.callId !== null) result.callId = BigInt(result.callId);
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
    const rows = await this.prisma.callParticipant.findMany();
    return this.serialize(rows);
  }

  async findOne(callId: string, userId: string) {
    const item = await this.prisma.callParticipant.findUnique({ where: { callId_userId: { callId: BigInt(callId), userId: Number(userId) } } });
    if (!item) throw new NotFoundException('Không tìm thấy bản ghi');
    return this.serialize(item);
  }

  async create(dto: CreateCallParticipantDto) {
    const created = await this.prisma.callParticipant.create({ data: this.toPrismaData(dto as any) as any });
    return this.serialize(created);
  }

  async update(callId: string, userId: string, dto: UpdateCallParticipantDto) {
    await this.findOne(callId, userId);
    const updated = await this.prisma.callParticipant.update({ where: { callId_userId: { callId: BigInt(callId), userId: Number(userId) } }, data: this.toPrismaData(dto as any) });
    return this.serialize(updated);
  }

  async remove(callId: string, userId: string) {
    await this.findOne(callId, userId);
    const deleted = await this.prisma.callParticipant.delete({ where: { callId_userId: { callId: BigInt(callId), userId: Number(userId) } } });
    return this.serialize(deleted);
  }
}
