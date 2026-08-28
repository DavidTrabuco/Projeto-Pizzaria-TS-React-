import { ApiProperty } from "@nestjs/swagger";
import { Transform } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';
import { sanitizarTexto } from '../../common/sanitize';

export class CreateUsuarioDto {

    @ApiProperty({ example: 'João Silva', description: 'Nome completo do usuário' })
    @Transform(({ value }) => (typeof value === 'string' ? sanitizarTexto(value) : value))
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    nome: string;

    @ApiProperty({ example: 'jaodasilva@email.com', description: 'Email do usuário' })
    @IsEmail()
    email: string;

    @ApiProperty({ example: 'senha123', description: 'Senha do usuário' })
    @IsString()
    @MinLength(6)
    senha: string;

    @ApiProperty({ example: '(71) 99999-9999', description: 'Telefone do usuário' })
    @Transform(({ value }) => (typeof value === 'string' ? sanitizarTexto(value) : value))
    @IsString()
    @IsNotEmpty()
    @MaxLength(20)
    telefone: string;
}
