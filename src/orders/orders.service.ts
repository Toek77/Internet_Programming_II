import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { EVENT_PUBLISHER } from 'src/core/tokens';
import { CreateOrderDto } from './dto/create-order.dto';
import { CreateReceiptDto } from '../receipts/dto/create-receipt.dto';
import { ReceiptsService } from '../receipts/receipts.service';

@Injectable()
export class OrdersService {
  constructor(
    @Inject('ORDERS_SERVICE') private client: ClientProxy,
    @Inject(EVENT_PUBLISHER) private readonly publisher: any,
    private readonly receiptsService: ReceiptsService,
  ) {}

  async createOrder(orderDto: CreateOrderDto) {
    this.client.emit('order_created', {
      order: orderDto,
      createdAt: new Date().toISOString(),
    });

    this.publisher.publish('order_created', {
      order: orderDto,
    });

    // Integrate with receipts
    const receiptDto: CreateReceiptDto = {
      issuedAt: orderDto.issuedAt,
      name: orderDto.name,
      price: orderDto.price,
    };

    // Create a receipt (with notifications)
    const createdReceipt = await this.receiptsService.create(receiptDto);


    return {
      status: 'Order accepted',
      order: orderDto,
      receipt: createdReceipt
    };
  }
}