import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class UpdateHeroSectionDto {
  @ApiPropertyOptional({ example: 'Solid Wood Products' })
  @IsOptional()
  @IsString()
  title?: string;

  @ApiPropertyOptional({ example: 'Premium quality wood for your home' })
  @IsOptional()
  @IsString()
  subtitle?: string;

  @ApiPropertyOptional({ example: '/uploads/hero-bg.jpg' })
  @IsOptional()
  @IsString()
  backgroundImage?: string;
}