import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { EVENT_PUBLISHER } from 'src/core/tokens';

@Injectable()
export class OrdersService {
  constructor(
    @Inject('ORDERS_SERVICE') private client: ClientProxy,

    @Inject(EVENT_PUBLISHER)
    private readonly publisher: any,
  ) {}

  createOrder(orderDto: any) {
    this.client.emit('order_created', {
      order: orderDto,
      createdAt: new Date().toISOString(),
    });

    // clean event system (NO circular dependency)
    this.publisher.publish('order_created', {
      order: orderDto,
    });

    return {
      status: 'Order accepted',
      order: orderDto,
    };
  }
}