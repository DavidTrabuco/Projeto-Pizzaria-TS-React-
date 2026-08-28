import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, HttpCode } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { EnderecosService } from './enderecos.service';
import { CreateEnderecoDto } from './dto/create-endereco.dto';
import { UpdateEnderecoDto } from './dto/update-endereco.dto';
import { AuthGuard } from '@nestjs/passport';

@ApiTags('enderecos')
@Controller('enderecos')
export class EnderecosController {
  constructor(private readonly enderecosService: EnderecosService) {}

  // Endereço da pizzaria exibido na loja → leitura pública.
  @Get()
  @ApiOperation({ summary: 'Listar endereços (público)' })
  findAll() {
    return this.enderecosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar um endereço por ID (público)' })
  findOne(@Param('id') id: string) {
    return this.enderecosService.findOne(id);
  }

  // Alterações só por admin.
  @Post()
  @HttpCode(201)
  @UseGuards(AuthGuard('jwtAdmin'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Criar endereço' })
  create(@Body() createEnderecoDto: CreateEnderecoDto) {
    return this.enderecosService.create(createEnderecoDto);
  }

  @Patch(':id')
  @UseGuards(AuthGuard('jwtAdmin'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Atualizar um endereço existente' })
  update(@Param('id') id: string, @Body() updateEnderecoDto: UpdateEnderecoDto) {
    return this.enderecosService.update(id, updateEnderecoDto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwtAdmin'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Remover um endereço' })
  remove(@Param('id') id: string) {
    return this.enderecosService.remove(id);
  }
}
