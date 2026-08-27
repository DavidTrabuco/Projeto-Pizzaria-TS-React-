import {
  Injectable,
  ConflictException,
  NotFoundException,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { Usuario, UsuarioDocument } from './entities/usuario.entity';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectModel(Usuario.name) private usuarioModel: Model<UsuarioDocument>,
    private jwtService: JwtService,
  ) {}

  async cadastrar(nome: string, email: string, senha: string, telefone: string) {
    const jaExiste = await this.usuarioModel.findOne({ email });
    if (jaExiste) {
      throw new ConflictException('Esse email já está cadastrado.');
    }

    const senhaCriptografada = await bcrypt.hash(senha, 10);
    await this.usuarioModel.create({ nome, email, senha: senhaCriptografada, telefone });

    const token = this.jwtService.sign({ email, nome, role: 'usuario' });
    return { token };
  }

  async login(email: string, senha: string) {
    const usuario = await this.usuarioModel.findOne({ email });
    if (!usuario) {
      throw new UnauthorizedException('Email ou senha incorretos.');
    }

    const senhaBate = await bcrypt.compare(senha, usuario.senha);
    if (!senhaBate) {
      throw new UnauthorizedException('Email ou senha incorretos.');
    }

    const token = this.jwtService.sign({ email, nome: usuario.nome, role: 'usuario' });
    return { token };
  }

  async redefinirSenha(email: string, senhaAtual: string, novaSenha: string) {
    const usuario = await this.usuarioModel.findOne({ email });
    if (!usuario) {
      throw new NotFoundException('Email não encontrado.');
    }

    // Sem esta checagem qualquer pessoa redefine a senha de qualquer conta
    // sabendo apenas o email.
    const senhaBate = await bcrypt.compare(senhaAtual, usuario.senha);
    if (!senhaBate) {
      throw new UnauthorizedException('Senha atual incorreta.');
    }

    if (novaSenha.length < 6) {
      throw new BadRequestException('A nova senha deve ter pelo menos 6 caracteres.');
    }

    const senhaCriptografada = await bcrypt.hash(novaSenha, 10);
    await this.usuarioModel.updateOne({ email }, { senha: senhaCriptografada });

    return { mensagem: 'Senha redefinida com sucesso.' };
  }
}
