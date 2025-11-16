import { Injectable, Logger } from '@nestjs/common';
import { CreateOrderDto } from 'helps-bussines-shared';
import { PrismaService } from './infra/prisma/prisma.service';
import { OrderStatus, OrderCarClass } from '@prisma/client';

@Injectable()
export class AppService {
  private readonly logger = new Logger(AppService.name);

  constructor(private readonly prismaService: PrismaService) {}

  public ping() {
    return { message: 'pong' };
  }

  public async create(dto: CreateOrderDto, customerId: string) {
    this.logger.log(`Creating order for customer: ${customerId}`);

    try {
      const result = await this.prismaService.order.create({
        data: {
          customerId,
          pickupAddress: dto.pickupAddress,
          pickupLat: dto.pickupLat,
          pickupLon: dto.pickupLon,
          destinationAddress: dto.destinationAddress,
          destinationLat: dto.destinationLat,
          destinationLon: dto.destinationLon,
          pickupTime: new Date(dto.pickupTime),
          priceCents: dto.priceCents,
          carClass: dto.carClass as OrderCarClass,
          carDetailsNote: dto.carDetailsNote,
          requiresMeetSign: dto.requiresMeetSign ?? false,
          requiresChildSeat: dto.requiresChildSeat ?? false,
          allowsAnimals: dto.allowsAnimals ?? false,
          status: OrderStatus.ACTIVE,
        },
      });

      this.logger.log(`Order created successfully: ${result.id}`);
      return result;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      const errorStack = error instanceof Error ? error.stack : undefined;
      this.logger.error(`Create order error: ${errorMessage}`, errorStack);
      throw error;
    }
  }
}
