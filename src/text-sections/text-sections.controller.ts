import {
  Controller, Get, Post, Patch,
  Delete, Body, Param, UseGuards,
} from '@nestjs/common';
import { TextSectionsService } from './text-sections.service';
import { CreateTextSectionDto } from './dto/create-text-section.dto';
import { UpdateTextSectionDto } from './dto/update-text-section.dto';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';

@ApiTags('Text Sections')
@Controller('text-sections')
export class TextSectionsController {
  constructor(private textSectionsService: TextSectionsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all text sections (Public)' })
  findAll() {
    return this.textSectionsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get text section by ID (Public)' })
  findOne(@Param('id') id: string) {
    return this.textSectionsService.findOne(id);
  }

  @Get('key/:key')
  @ApiOperation({ summary: 'Get text section by key (Public)' })
  findByKey(@Param('key') key: string) {
    return this.textSectionsService.findByKey(key);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create text section (Admin only)' })
  create(@Body() dto: CreateTextSectionDto) {
    return this.textSectionsService.create(dto);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update text section (Admin only)' })
  update(@Param('id') id: string, @Body() dto: UpdateTextSectionDto) {
    return this.textSectionsService.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete text section (Admin only)' })
  remove(@Param('id') id: string) {
    return this.textSectionsService.remove(id);
  }
}