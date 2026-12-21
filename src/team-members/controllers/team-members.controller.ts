import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { TeamMembersService } from '../services/team-members.service';
import { CreateTeamMemberDto } from '../dto/create-team-members.dto';
import { UpdateTeamMemberDto } from '../dto/update-team-members.dto';

@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@ApiTags('TeamMembers')
@Controller('team-members')
export class TeamMembersController {
  constructor(private readonly service: TeamMembersService) {}

  @Post()
  @ApiOperation({ summary: 'Thêm mới' })
  create(@Body() dto: CreateTeamMemberDto) {
    return this.service.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Xem tất cả' })
  findAll() {
    return this.service.findAll();
  }

  @Get(':teamId/:userId')
  @ApiOperation({ summary: 'Xem chi tiết một bản ghi' })
  findOne(@Param('teamId') teamId: string, @Param('userId') userId: string) {
    return this.service.findOne(teamId, userId);
  }

  @Patch(':teamId/:userId')
  @ApiOperation({ summary: 'Cập nhật' })
  update(@Param('teamId') teamId: string, @Param('userId') userId: string, @Body() dto: UpdateTeamMemberDto) {
    return this.service.update(teamId, userId, dto);
  }

  @Delete(':teamId/:userId')
  @ApiOperation({ summary: 'Xóa' })
  remove(@Param('teamId') teamId: string, @Param('userId') userId: string) {
    return this.service.remove(teamId, userId);
  }
}
