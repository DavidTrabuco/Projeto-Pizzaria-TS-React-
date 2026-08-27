import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { PedidosService } from './pedidos.service';
import { PedidosController } from './pedidos.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Pedido, PedidoSchema } from './entities/pedido.entity';
import { JwtStrategy } from '../Auth/jwtstrategy';

@Module({
  imports: [
    PassportModule,
    MongooseModule.forFeature([{ name: Pedido.name, schema: PedidoSchema }]),
  ],
  controllers: [PedidosController],
  providers: [PedidosService, JwtStrategy],
})
export class PedidosModule {}
