import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateHeroSectionDto } from './dto/update-hero-section.dto';

@Injectable()
export class HeroSectionService {
  constructor(private prisma: PrismaService) {}

  async get() {
    const hero = await this.prisma.heroSection.findFirst();
    if (!hero) throw new NotFoundException('Hero section not found');
    return hero;
  }

  async update(dto: UpdateHeroSectionDto) {
    const hero = await this.prisma.heroSection.findFirst();

    if (!hero) {
      return this.prisma.heroSection.create({
        data: {
          title: dto.title ?? 'Solid Wood Products',
          subtitle: dto.subtitle ?? null,
          backgroundImage: dto.backgroundImage ?? null,
        },
      });
    }

    return this.prisma.heroSection.update({
      where: { id: hero.id },
      data: dto,
    });
  }
}
