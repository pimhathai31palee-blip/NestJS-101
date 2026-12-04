import { BadRequestException, Controller, Get, Query } from '@nestjs/common';
import { FineBookType, FineService } from './fine.service.js';

const ALLOWED_TYPES: FineBookType[] = ['general', 'reserve', 'reference'];

@Controller('fine')
export class FineController {
  constructor(private readonly fineService: FineService) {}

  @Get()
  getFine(
    @Query('days') daysRaw?: string,
    @Query('type') typeRaw?: string,
  ) {
    const days = Number(daysRaw);
    if (
      daysRaw === undefined ||
      daysRaw.trim() === '' ||
      Number.isNaN(days) ||
      !Number.isInteger(days) ||
      days < 0
    ) {
      throw new BadRequestException('days ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }

    const type = typeRaw?.toLowerCase() as FineBookType | undefined;
    if (!type || !ALLOWED_TYPES.includes(type)) {
      throw new BadRequestException(
        'type ต้องเป็น general, reserve หรือ reference',
      );
    }

    return this.fineService.calculateFine(days, type);
  }
}