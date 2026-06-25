import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ReorderImagesDto } from './dto/reorder-images.dto';

@Injectable()
export class UploadService {
  constructor(private prisma: PrismaService) {}

  async uploadProductImage(
    productId: string,
    file: Express.Multer.File,
  ) {
    // Verify product exists
    const product = await this.prisma.product.findUnique({ where: { id: productId } });
    if (!product) throw new NotFoundException('Product not found');

    // Get current max order for this product
    const lastImage = await this.prisma.productImage.findFirst({
      where: { productId },
      orderBy: { order: 'desc' },
    });
    const nextOrder = lastImage ? lastImage.order + 1 : 0;

    const url = `/uploads/${file.filename}`;

    return this.prisma.productImage.create({
      data: {
        url,
        alt: file.originalname,
        order: nextOrder,
        productId,
      },
    });
  }

  async reorderImages(productId: string, dto: ReorderImagesDto) {
    // Verify product exists
    const product = await this.prisma.product.findUnique({ where: { id: productId } });
    if (!product) throw new NotFoundException('Product not found');

    // Verify all image IDs belong to this product
    const images = await this.prisma.productImage.findMany({ where: { productId } });
    const existingIds = new Set(images.map((img) => img.id));

    for (const id of dto.imageIds) {
      if (!existingIds.has(id)) {
        throw new BadRequestException(`Image ${id} does not belong to this product`);
      }
    }

    // Update order for each image
    await Promise.all(
      dto.imageIds.map((id, index) =>
        this.prisma.productImage.update({
          where: { id },
          data: { order: index },
        }),
      ),
    );

    return this.prisma.productImage.findMany({
      where: { productId },
      orderBy: { order: 'asc' },
    });
  }

  async deleteImage(imageId: string) {
    const image = await this.prisma.productImage.findUnique({ where: { id: imageId } });
    if (!image) throw new NotFoundException('Image not found');
    await this.prisma.productImage.delete({ where: { id: imageId } });
    return { message: 'Image deleted successfully' };
  }
}