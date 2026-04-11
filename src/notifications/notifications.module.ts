// import { forwardRef, Module } from '@nestjs/common';
// import { NotificationsService } from './notifications.service';
// import { OrdersModule } from 'src/orders/orders.module';

// @Module({
//   imports: [
//     forwardRef(() => OrdersModule), // ✅ IMPORTANT
//   ],
//   providers: [NotificationsService],
//   exports: [NotificationsService],
// })
// export class NotificationsModule {}

import { Module } from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import { CoreModule } from 'src/core/core.module';

@Module({
  imports: [CoreModule],
  providers: [NotificationsService],
  exports: [NotificationsService],
})
export class NotificationsModule {}