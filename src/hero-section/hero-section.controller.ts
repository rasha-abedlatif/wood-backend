import { Controller, Get, Patch, Body, UseGuards } from '@nestjs/common';
import { HeroSectionService } from './hero-section.service';
import { UpdateHeroSectionDto } from './dto/update-hero-section.dto';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';

@ApiTags('Hero Section')
@Controller('hero-section')
export class HeroSectionController {
  constructor(private heroSectionService: HeroSectionService) {}

  // PUBLIC - frontend reads this to display the hero
  @Get()
  @ApiOperation({ summary: 'Get hero section content (Public)' })
  get() {
    return this.heroSectionService.get();
  }

  // ADMIN ONLY - dashboard updates this
  @Patch()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update hero section (Admin only)' })
  update(@Body() dto: UpdateHeroSectionDto) {
    return this.heroSectionService.update(dto);
  }
}