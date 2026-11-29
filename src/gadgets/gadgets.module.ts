import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GadgetsController } from './gadgets.controller';
import { GadgetsService } from './gadgets.service';
import { GadgetEntity } from './entities/gadget.entity';

@Module({
  imports: [TypeOrmModule.forFeature([GadgetEntity])],
  controllers: [GadgetsController],
  providers: [GadgetsService],
})
export class GadgetsModule {}