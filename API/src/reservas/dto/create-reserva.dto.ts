import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString, MaxLength } from 'class-validator';
import { sanitizarTexto } from '../../common/sanitize';

export class CreateReservaDto {
  @ApiProperty({ description: 'Nome do cliente', example: 'João da Silva' })
  @Transform(({ value }) => (typeof value === 'string' ? sanitizarTexto(value) : value))
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  nome: string;

  @ApiProperty({ description: 'Quantidade de pessoas', example: 4 })
  @IsNumber()
  @IsPositive()
  pessoas: number;

  @ApiProperty({ description: 'Data e horário da reserva', example: '2023-12-31T20:00:00.000Z' })
  @IsString()
  @IsNotEmpty()
  dataHorario: string;

  @ApiProperty({ description: 'Contato telefônico ou email', example: '11999999999' })
  @Transform(({ value }) => (typeof value === 'string' ? sanitizarTexto(value) : value))
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  contato: string;

  @ApiProperty({ description: 'Status da reserva', example: 'pendente', required: false })
  @IsOptional()
  @IsString()
  status?: string;
}
