import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class CreateTextSectionDto {
  @ApiProperty()
  @IsString()
  key: string;

  @ApiProperty()
  @IsString()
  content: string;
}