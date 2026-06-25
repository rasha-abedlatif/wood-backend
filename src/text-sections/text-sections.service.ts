import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTextSectionDto } from './dto/create-text-section.dto';
import { UpdateTextSectionDto } from './dto/update-text-section.dto';

@Injectable()
export class TextSectionsService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.textSection.findMany({ orderBy: { key: 'asc' } });
  }

  async findOne(id: string) {
    const section = await this.prisma.textSection.findUnique({ where: { id } });
    if (!section) throw new NotFoundException('Text section not found');
    return section;
  }

  async findByKey(key: string) {
    const section = await this.prisma.textSection.findUnique({ where: { key } });
    if (!section) throw new NotFoundException(`Text section with key "${key}" not found`);
    return section;
  }

  async create(dto: CreateTextSectionDto) {
    return this.prisma.textSection.create({ data: dto });
  }

  async update(id: string, dto: UpdateTextSectionDto) {
    await this.findOne(id);
    return this.prisma.textSection.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.textSection.delete({ where: { id } });
    return { message: 'Text section deleted successfully' };
  }
}