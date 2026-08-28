import { Controller, Post, Body } from '@nestjs/common';
import { UsuariosService } from './usuario.service';
import { ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { LoginUsuarioDto } from './dto/login-usuario.dto';
import { ResetSenhaDto } from './dto/reset-senha.dto';
@ApiTags('Usuarios')
@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Throttle({ default: { ttl: 60000, limit: 5 } })
  @Post('cadastrar')
  cadastrar(@Body() body: CreateUsuarioDto) {
    return this.usuariosService.cadastrar(body.nome, body.email, body.senha, body.telefone);
  }

  @Throttle({ default: { ttl: 60000, limit: 5 } })
  @Post('login')
  login(@Body() body: LoginUsuarioDto) {
    return this.usuariosService.login(body.email, body.senha);
  }

  @Throttle({ default: { ttl: 60000, limit: 5 } })
  @Post('redefinir-senha')
  redefinirSenha(@Body() body: ResetSenhaDto) {
    return this.usuariosService.redefinirSenha(body.email, body.senhaAtual, body.novaSenha);
  }
}
