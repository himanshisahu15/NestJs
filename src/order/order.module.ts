import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/user/user.entity';
import { OrderService } from './order.service';
import { OrderController } from './order.controller';
import { Order } from './order.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Order, User])],
  providers: [OrderService],
  controllers: [OrderController],
})
export class OrderModule {}
