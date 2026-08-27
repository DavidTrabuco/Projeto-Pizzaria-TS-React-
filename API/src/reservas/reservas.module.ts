import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { ReservasService } from './reservas.service';
import { ReservasController } from './reservas.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Reserva, ReservaSchema } from './entities/reserva.entity';
import { JwtStrategy } from '../Auth/jwtstrategy';
import { JwtUsuarioStrategy } from '../Auth/jwtusuario.strategy';

@Module({
  imports: [
    PassportModule,
    MongooseModule.forFeature([{ name: Reserva.name, schema: ReservaSchema }]),
  ],
  controllers: [ReservasController],
  providers: [ReservasService, JwtStrategy, JwtUsuarioStrategy],
})
export class ReservasModule {}
