import { BadRequestException, Controller, Get, Query } from '@nestjs/common';
import {
  ElectricityService,
  ElectricityType,
} from './electricity.service.js';

const ALLOWED_TYPES: ElectricityType[] = ['residential', 'business'];

@Controller('electricity')
export class ElectricityController {
  constructor(private readonly electricityService: ElectricityService) {}

  @Get()
  getElectricity(
    @Query('units') unitsRaw?: string,
    @Query('type') typeRaw?: string,
  ) {
    const units = Number(unitsRaw);
    if (
      unitsRaw === undefined ||
      unitsRaw.trim() === '' ||
      Number.isNaN(units) ||
      !Number.isInteger(units) ||
      units < 0
    ) {
      throw new BadRequestException('units ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }

    const type = typeRaw?.toLowerCase() as ElectricityType | undefined;
    if (!type || !ALLOWED_TYPES.includes(type)) {
      throw new BadRequestException(
        'type ต้องเป็น residential หรือ business',
      );
    }

    return this.electricityService.calculateElectricity(units, type);
  }
}