import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { MessageReadsService } from '../services/message-reads.service';
import { CreateMessageReadDto } from '../dto/create-message-reads.dto';
import { UpdateMessageReadDto } from '../dto/update-message-reads.dto';

@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@ApiTags('MessageReads')
@Controller('message-reads')
export class MessageReadsController {
  constructor(private readonly service: MessageReadsService) {}

  @Post()
  @ApiOperation({ summary: 'Thêm mới' })
  create(@Body() dto: CreateMessageReadDto) {
    return this.service.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Xem tất cả' })
  findAll() {
    return this.service.findAll();
  }

  @Get(':messageId/:userId')
  @ApiOperation({ summary: 'Xem chi tiết một bản ghi' })
  findOne(@Param('messageId') messageId: string, @Param('userId') userId: string) {
    return this.service.findOne(messageId, userId);
  }

  @Patch(':messageId/:userId')
  @ApiOperation({ summary: 'Cập nhật' })
  update(@Param('messageId') messageId: string, @Param('userId') userId: string, @Body() dto: UpdateMessageReadDto) {
    return this.service.update(messageId, userId, dto);
  }

  @Delete(':messageId/:userId')
  @ApiOperation({ summary: 'Xóa' })
  remove(@Param('messageId') messageId: string, @Param('userId') userId: string) {
    return this.service.remove(messageId, userId);
  }
}
