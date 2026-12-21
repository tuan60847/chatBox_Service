import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { MessageAttachmentsService } from '../services/message-attachments.service';
import { CreateMessageAttachmentDto } from '../dto/create-message-attachments.dto';
import { UpdateMessageAttachmentDto } from '../dto/update-message-attachments.dto';

@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@ApiTags('MessageAttachments')
@Controller('message-attachments')
export class MessageAttachmentsController {
  constructor(private readonly service: MessageAttachmentsService) {}

  @Post()
  @ApiOperation({ summary: 'Thêm mới' })
  create(@Body() dto: CreateMessageAttachmentDto) {
    return this.service.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Xem tất cả' })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Xem chi tiết một bản ghi' })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Cập nhật' })
  update(@Param('id') id: string, @Body() dto: UpdateMessageAttachmentDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Xóa' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
