import { Injectable } from '@nestjs/common';

export type FineBookType = 'general' | 'reserve' | 'reference';

@Injectable()
export class FineService {
  private readonly rates: Record<FineBookType, number> = {
    general: 5,
    reserve: 20,
    reference: 50,
  };

  calculateFine(days: number, type: FineBookType) {
    const chargeableDays = Math.max(0, days - 3);
    const rate = this.rates[type];
    const total = Math.min(500, chargeableDays * rate);

    return {
      days,
      type,
      chargeableDays,
      rate,
      total,
    };
  }
}