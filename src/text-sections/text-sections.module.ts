import { Module } from '@nestjs/common';
import { TextSectionsService } from './text-sections.service';
import { TextSectionsController } from './text-sections.controller';

@Module({
  controllers: [TextSectionsController],
  providers: [TextSectionsService],
})
export class TextSectionsModule {}