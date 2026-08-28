import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { ArrayNotEmpty, IsArray, IsIn, IsNotEmpty, IsNumber, IsPositive, IsString, MaxLength } from 'class-validator';
import { sanitizarTexto } from '../../common/sanitize';

const STATUS_PEDIDO = ['pendente', 'confirmado', 'em preparo', 'saiu para entrega', 'entregue'] as const;

export class CreatePedidoDto {
  @ApiProperty({ example: 'Maria Oliveira' })
  @Transform(({ value }) => (typeof value === 'string' ? sanitizarTexto(value) : value))
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  nomeCliente: string;

  @ApiProperty({ example: ['Pizza Calabresa G', 'Refrigerante 2L'], isArray: true, type: String })
  @Transform(({ value }) =>
    Array.isArray(value) ? value.map((item) => (typeof item === 'string' ? sanitizarTexto(item) : item)) : value,
  )
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  itens: string[];

  @ApiProperty({ example: 89.9 })
  @IsNumber()
  @IsPositive()
  total: number;

  @ApiProperty({ example: 'pendente', enum: STATUS_PEDIDO })
  @IsIn(STATUS_PEDIDO)
  status: (typeof STATUS_PEDIDO)[number];
}
