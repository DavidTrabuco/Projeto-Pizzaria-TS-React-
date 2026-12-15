import { ApiProperty } from '@nestjs/swagger';
import { IsString, MinLength } from 'class-validator';

export class EditarSenhaDto {
    @ApiProperty({ example: 'senha_atual_123' })
    @IsString()
    senhaAtual: string;

    @ApiProperty({ example: 'nova_senha_456' })
    @IsString()
    @MinLength(6, { message: 'A nova senha deve ter pelo menos 6 caracteres.' })
    novaSenha: string;
}
