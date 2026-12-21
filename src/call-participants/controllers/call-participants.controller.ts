import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { CallParticipantsService } from '../services/call-participants.service';
import { CreateCallParticipantDto } from '../dto/create-call-participants.dto';
import { UpdateCallParticipantDto } from '../dto/update-call-participants.dto';

@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@ApiTags('CallParticipants')
@Controller('call-participants')
export class CallParticipantsController {
  constructor(private readonly service: CallParticipantsService) {}

  @Post()
  @ApiOperation({ summary: 'Thêm mới' })
  create(@Body() dto: CreateCallParticipantDto) {
    return this.service.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Xem tất cả' })
  findAll() {
    return this.service.findAll();
  }

  @Get(':callId/:userId')
  @ApiOperation({ summary: 'Xem chi tiết một bản ghi' })
  findOne(@Param('callId') callId: string, @Param('userId') userId: string) {
    return this.service.findOne(callId, userId);
  }

  @Patch(':callId/:userId')
  @ApiOperation({ summary: 'Cập nhật' })
  update(@Param('callId') callId: string, @Param('userId') userId: string, @Body() dto: UpdateCallParticipantDto) {
    return this.service.update(callId, userId, dto);
  }

  @Delete(':callId/:userId')
  @ApiOperation({ summary: 'Xóa' })
  remove(@Param('callId') callId: string, @Param('userId') userId: string) {
    return this.service.remove(callId, userId);
  }
}
