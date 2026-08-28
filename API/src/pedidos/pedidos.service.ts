import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreatePedidoDto } from './dto/create-pedido.dto';
import { UpdatePedidoDto } from './dto/update-pedido.dto';
import { Pedido, PedidoDocument } from './entities/pedido.entity';

@Injectable()
export class PedidosService {
  constructor(
    @InjectModel(Pedido.name) private pedidoModel: Model<PedidoDocument>,
  ) {}

  async create(createPedidoDto: CreatePedidoDto) {
    return this.pedidoModel.create(createPedidoDto);
  }

  async findAll() {
    return this.pedidoModel.find();
  }

  async findOne(id: string) {
    const pedido = await this.pedidoModel.findById(id);
    if (!pedido) {
      throw new NotFoundException(`Pedido ${id} não encontrado.`);
    }
    return pedido;
  }

  async update(id: string, updatePedidoDto: UpdatePedidoDto) {
    const pedido = await this.pedidoModel.findByIdAndUpdate(id, updatePedidoDto, { new: true });
    if (!pedido) {
      throw new NotFoundException(`Pedido ${id} não encontrado.`);
    }
    return pedido;
  }

  async remove(id: string) {
    const pedido = await this.pedidoModel.findByIdAndDelete(id);
    if (!pedido) {
      throw new NotFoundException(`Pedido ${id} não encontrado.`);
    }
    return pedido;
  }
}
