import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { CallEventsService } from '../services/call-events.service';
import { CreateCallEventDto } from '../dto/create-call-events.dto';
import { UpdateCallEventDto } from '../dto/update-call-events.dto';

@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@ApiTags('CallEvents')
@Controller('call-events')
export class CallEventsController {
  constructor(private readonly service: CallEventsService) {}

  @Post()
  @ApiOperation({ summary: 'Thêm mới' })
  create(@Body() dto: CreateCallEventDto) {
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
  update(@Param('id') id: string, @Body() dto: UpdateCallEventDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Xóa' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
