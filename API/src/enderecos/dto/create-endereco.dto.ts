import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';
import { sanitizarTexto } from '../../common/sanitize';

export class CreateEnderecoDto {
  @ApiProperty({ description: 'Logradouro do endereço (rua, avenida)', example: 'Rua das Flores' })
  @Transform(({ value }) => (typeof value === 'string' ? sanitizarTexto(value) : value))
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  logradouro!: string;

  @ApiProperty({ description: 'Número do imóvel', example: '123' })
  @Transform(({ value }) => (typeof value === 'string' ? sanitizarTexto(value) : value))
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  numero!: string;

  @ApiPropertyOptional({ description: 'Complemento (opcional)', example: 'Apto 45' })
  @Transform(({ value }) => (typeof value === 'string' ? sanitizarTexto(value) : value))
  @IsOptional()
  @IsString()
  @MaxLength(100)
  complemento?: string;

  @ApiProperty({ description: 'Bairro', example: 'Centro' })
  @Transform(({ value }) => (typeof value === 'string' ? sanitizarTexto(value) : value))
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  bairro!: string;

  @ApiProperty({ description: 'Cidade', example: 'São Paulo' })
  @Transform(({ value }) => (typeof value === 'string' ? sanitizarTexto(value) : value))
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  cidade!: string;

  @ApiProperty({ description: 'Estado', example: 'SP' })
  @Transform(({ value }) => (typeof value === 'string' ? sanitizarTexto(value) : value))
  @IsString()
  @IsNotEmpty()
  @MaxLength(2)
  estado!: string;

  @ApiProperty({ description: 'CEP', example: '01001-000' })
  @Transform(({ value }) => (typeof value === 'string' ? sanitizarTexto(value) : value))
  @IsString()
  @IsNotEmpty()
  @MaxLength(15)
  cep!: string;
}
