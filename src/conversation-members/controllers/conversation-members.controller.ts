import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { ConversationMembersService } from '../services/conversation-members.service';
import { CreateConversationMemberDto } from '../dto/create-conversation-members.dto';
import { UpdateConversationMemberDto } from '../dto/update-conversation-members.dto';

@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@ApiTags('ConversationMembers')
@Controller('conversation-members')
export class ConversationMembersController {
  constructor(private readonly service: ConversationMembersService) {}

  @Post()
  @ApiOperation({ summary: 'Thêm mới' })
  create(@Body() dto: CreateConversationMemberDto) {
    return this.service.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Xem tất cả' })
  findAll() {
    return this.service.findAll();
  }

  @Get(':conversationId/:userId')
  @ApiOperation({ summary: 'Xem chi tiết một bản ghi' })
  findOne(@Param('conversationId') conversationId: string, @Param('userId') userId: string) {
    return this.service.findOne(conversationId, userId);
  }

  @Patch(':conversationId/:userId')
  @ApiOperation({ summary: 'Cập nhật' })
  update(@Param('conversationId') conversationId: string, @Param('userId') userId: string, @Body() dto: UpdateConversationMemberDto) {
    return this.service.update(conversationId, userId, dto);
  }

  @Delete(':conversationId/:userId')
  @ApiOperation({ summary: 'Xóa' })
  remove(@Param('conversationId') conversationId: string, @Param('userId') userId: string) {
    return this.service.remove(conversationId, userId);
  }
}
