import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, HttpCode } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { ReservasService } from './reservas.service';
import { CreateReservaDto } from './dto/create-reserva.dto';
import { UpdateReservaDto } from './dto/update-reserva.dto';

@ApiTags('reservas')
@Controller('reservas')
export class ReservasController {
  constructor(private readonly reservasService: ReservasService) {}

  // Reserva exige login. Aceita usuário comum (loja) ou admin (dashboard).
  @Post()
  @HttpCode(201)
  @UseGuards(AuthGuard(['jwtUsuario', 'jwtAdmin']))
  @ApiBearerAuth()
  create(@Body() createReservaDto: CreateReservaDto) {
    return this.reservasService.create(createReservaDto);
  }

  // Listagem/edição/remoção veem as reservas de todos → só admin.
  @Get()
  @UseGuards(AuthGuard('jwtAdmin'))
  @ApiBearerAuth()
  findAll() {
    return this.reservasService.findAll();
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwtAdmin'))
  @ApiBearerAuth()
  findOne(@Param('id') id: string) {
    return this.reservasService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(AuthGuard('jwtAdmin'))
  @ApiBearerAuth()
  update(@Param('id') id: string, @Body() updateReservaDto: UpdateReservaDto) {
    return this.reservasService.update(id, updateReservaDto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwtAdmin'))
  @ApiBearerAuth()
  remove(@Param('id') id: string) {
    return this.reservasService.remove(id);
  }
}
