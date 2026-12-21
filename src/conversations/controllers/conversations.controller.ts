import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { ConversationsService } from '../services/conversations.service';
import { CreateConversationDto } from '../dto/create-conversations.dto';
import { UpdateConversationDto } from '../dto/update-conversations.dto';

@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@ApiTags('Conversations')
@Controller('conversations')
export class ConversationsController {
  constructor(private readonly service: ConversationsService) {}

  @Post()
  @ApiOperation({ summary: 'Thêm mới' })
  create(@Body() dto: CreateConversationDto) {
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
  update(@Param('id') id: string, @Body() dto: UpdateConversationDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Xóa' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
