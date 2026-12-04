import { BadRequestException, Controller, Get, Query } from '@nestjs/common';
import { ShippingService, ShippingZone } from './shipping.service.js';

const ALLOWED_ZONES: ShippingZone[] = ['bangkok', 'north', 'south'];

@Controller('shipping')
export class ShippingController {
  constructor(private readonly shippingService: ShippingService) {}

  @Get()
  getShipping(
    @Query('weight') weightRaw?: string,
    @Query('zone') zoneRaw?: string,
  ) {
    const weight = Number(weightRaw);
    if (
      weightRaw === undefined ||
      weightRaw.trim() === '' ||
      Number.isNaN(weight) ||
      !Number.isFinite(weight) ||
      weight <= 0
    ) {
      throw new BadRequestException('weight ต้องเป็นตัวเลขที่มากกว่า 0');
    }

    const zone = zoneRaw?.toLowerCase() as ShippingZone | undefined;
    if (!zone || !ALLOWED_ZONES.includes(zone)) {
      throw new BadRequestException(
        'zone ต้องเป็น bangkok, north หรือ south',
      );
    }

    return this.shippingService.calculateShipping(weight, zone);
  }
}