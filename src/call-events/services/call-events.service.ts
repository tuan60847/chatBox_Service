import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateCallEventDto } from '../dto/create-call-events.dto';
import { UpdateCallEventDto } from '../dto/update-call-events.dto';

@Injectable()
export class CallEventsService {
  constructor(private readonly prisma: PrismaService) {}

  // id/callId là BigInt trong DB; chuỗi không hợp lệ sẽ trả 400 thay vì 500
  private toBigInt(value: string | number | bigint): bigint {
    try {
      return BigInt(value);
    } catch {
      throw new BadRequestException('ID không hợp lệ');
    }
  }

  private toPrismaData(data: Record<string, any>) {
    const result = { ...data };

    if (result.callId !== undefined && result.callId !== null) {
      result.callId = this.toBigInt(result.callId);
    }

    // metadata là cột LongText (String?), nên nếu client gửi object thì chuyển thành JSON string
    if (result.metadata !== undefined && result.metadata !== null && typeof result.metadata !== 'string') {
      result.metadata = JSON.stringify(result.metadata);
    }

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
    const rows = await this.prisma.callEvent.findMany({ orderBy: { id: 'desc' } });
    return this.serialize(rows);
  }

  async findOne(id: string) {
    const item = await this.prisma.callEvent.findUnique({ where: { id: this.toBigInt(id) } });
    if (!item) throw new NotFoundException('Không tìm thấy bản ghi');
    return this.serialize(item);
  }

  async create(dto: CreateCallEventDto) {
    const created = await this.prisma.callEvent.create({ data: this.toPrismaData(dto as any) as any });
    return this.serialize(created);
  }

  async update(id: string, dto: UpdateCallEventDto) {
    await this.findOne(id);
    const updated = await this.prisma.callEvent.update({
      where: { id: this.toBigInt(id) },
      data: this.toPrismaData(dto as any) as any,
    });
    return this.serialize(updated);
  }

  async remove(id: string) {
    await this.findOne(id);
    const deleted = await this.prisma.callEvent.delete({ where: { id: this.toBigInt(id) } });
    return this.serialize(deleted);
  }
}