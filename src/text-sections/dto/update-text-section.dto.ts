import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional } from 'class-validator';

export class UpdateTextSectionDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  content?: string;
}