import { Injectable } from '@nestjs/common';

export type ShippingZone = 'bangkok' | 'north' | 'south';

@Injectable()
export class ShippingService {
  private readonly zoneFees: Record<ShippingZone, number> = {
    bangkok: 0,
    north: 10,
    south: 25,
  };

  calculateShipping(weight: number, zone: ShippingZone) {
    const extraWeight = weight > 1 ? Math.ceil(weight - 1) : 0;
    const baseFee = 50 + extraWeight * 18;
    const zoneFee = this.zoneFees[zone];
    const total = baseFee + zoneFee;

    return {
      weight,
      zone,
      baseFee,
      zoneFee,
      total,
    };
  }
}