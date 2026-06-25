import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { HeroSectionModule } from './hero-section/hero-section.module';
import { BannersModule } from './banners/banners.module';
import { TextSectionsModule } from './text-sections/text-sections.module';
import { ServicesModule } from './services/services.module';
import { ProductsModule } from './products/products.module';
import { UploadModule } from './upload/upload.module';


@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    UsersModule,
    HeroSectionModule,
    BannersModule,
    TextSectionsModule,
    ServicesModule,
    ProductsModule,
    UploadModule,
  ],
})
export class AppModule {}