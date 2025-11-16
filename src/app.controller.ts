import { Controller } from '@nestjs/common';
import { AppService } from './app.service';
import { CreateOrderDto } from 'helps-bussines-shared';
import { MessagePattern } from '@nestjs/microservices';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @MessagePattern('order.ping')
  public ping() {
    return this.appService.ping();
  }

  @MessagePattern('order.create')
  public async create(data: { dto: CreateOrderDto; customerId: string }) {
    return this.appService.create(data.dto, data.customerId);
  }
}
