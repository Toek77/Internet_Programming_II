// import { Injectable, Inject, forwardRef } from '@nestjs/common';
// import { OrdersService } from 'src/orders/orders.service';

// @Injectable()
// export class NotificationsService {
//   constructor(
//     @Inject(forwardRef(() => OrdersService))
//     private readonly ordersService: OrdersService,
// ) {}

//   notify(event: string, payload: any) {
//     console.log(`[NOTIFY] ${event}`, payload);
//     return { ok: true };
//   }
// }


import { Inject, Injectable } from '@nestjs/common';
import { EVENT_PUBLISHER } from 'src/core/tokens';

@Injectable()
export class NotificationsService {
  constructor(
    @Inject(EVENT_PUBLISHER)
    private readonly publisher: any,
  ) {}

  notify(event: string, payload: any) {
    this.publisher.publish(event, payload);
    return { ok: true };
  }
}