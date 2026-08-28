import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateEnderecoDto } from './dto/create-endereco.dto';
import { UpdateEnderecoDto } from './dto/update-endereco.dto';
import { Endereco, EnderecoDocument } from './entities/endereco.entity';

@Injectable()
export class EnderecosService {
  constructor(
    @InjectModel(Endereco.name) private enderecoModel: Model<EnderecoDocument>,
  ) {}

  async create(createEnderecoDto: CreateEnderecoDto) {
    return this.enderecoModel.create(createEnderecoDto);
  }

  async findAll() {
    return this.enderecoModel.find();
  }

  async findOne(id: string) {
    const endereco = await this.enderecoModel.findById(id);
    if (!endereco) {
      throw new NotFoundException(`Endereço ${id} não encontrado.`);
    }
    return endereco;
  }

  async update(id: string, updateEnderecoDto: UpdateEnderecoDto) {
    const endereco = await this.enderecoModel.findByIdAndUpdate(id, updateEnderecoDto, { new: true });
    if (!endereco) {
      throw new NotFoundException(`Endereço ${id} não encontrado.`);
    }
    return endereco;
  }

  async remove(id: string) {
    const endereco = await this.enderecoModel.findByIdAndDelete(id);
    if (!endereco) {
      throw new NotFoundException(`Endereço ${id} não encontrado.`);
    }
    return endereco;
  }
}
