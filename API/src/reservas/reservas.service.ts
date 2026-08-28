import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateReservaDto } from './dto/create-reserva.dto';
import { UpdateReservaDto } from './dto/update-reserva.dto';
import { Reserva, ReservaDocument } from './entities/reserva.entity';

@Injectable()
export class ReservasService {
  constructor(
    @InjectModel(Reserva.name) private reservaModel: Model<ReservaDocument>,
  ) {}

  async create(createReservaDto: CreateReservaDto) {
    return this.reservaModel.create(createReservaDto);
  }

  async findAll() {
    return this.reservaModel.find();
  }

  async findOne(id: string) {
    const reserva = await this.reservaModel.findById(id);
    if (!reserva) {
      throw new NotFoundException(`Reserva ${id} não encontrada.`);
    }
    return reserva;
  }

  async update(id: string, updateReservaDto: UpdateReservaDto) {
    const reserva = await this.reservaModel.findByIdAndUpdate(id, updateReservaDto, { new: true });
    if (!reserva) {
      throw new NotFoundException(`Reserva ${id} não encontrada.`);
    }
    return reserva;
  }

  async remove(id: string) {
    const reserva = await this.reservaModel.findByIdAndDelete(id);
    if (!reserva) {
      throw new NotFoundException(`Reserva ${id} não encontrada.`);
    }
    return reserva;
  }
}
