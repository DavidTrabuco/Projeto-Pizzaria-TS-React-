import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, HttpCode } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { PedidosService } from './pedidos.service';
import { CreatePedidoDto } from './dto/create-pedido.dto';
import { UpdatePedidoDto } from './dto/update-pedido.dto';

@ApiTags('pedidos')
@Controller('pedidos')
export class PedidosController {
  constructor(private readonly pedidosService: PedidosService) {}

  // Checkout público: a loja permite pedido sem conta (não há vínculo
  // pedido→usuário no schema). Criar segue aberto de propósito.
  @Post()
  @HttpCode(201)
  create(@Body() createPedidoDto: CreatePedidoDto) {
    return this.pedidosService.create(createPedidoDto);
  }

  // Leitura/edição/remoção expõem os dados de TODOS os clientes → só admin.
  @Get()
  @UseGuards(AuthGuard('jwtAdmin'))
  @ApiBearerAuth()
  findAll() {
    return this.pedidosService.findAll();
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwtAdmin'))
  @ApiBearerAuth()
  findOne(@Param('id') id: string) {
    return this.pedidosService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(AuthGuard('jwtAdmin'))
  @ApiBearerAuth()
  update(@Param('id') id: string, @Body() updatePedidoDto: UpdatePedidoDto) {
    return this.pedidosService.update(id, updatePedidoDto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwtAdmin'))
  @ApiBearerAuth()
  remove(@Param('id') id: string) {
    return this.pedidosService.remove(id);
  }
}
