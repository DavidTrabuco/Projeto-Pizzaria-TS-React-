import {
  Injectable,
  ConflictException,
  NotFoundException,
  UnauthorizedException,
  BadRequestException,
  OnModuleInit,
  Logger,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { Admin, AdminDocument } from './entities/admin.entity';

@Injectable()
export class AdminService implements OnModuleInit {
  private readonly logger = new Logger(AdminService.name);

  constructor(
    @InjectModel(Admin.name) private adminModel: Model<AdminDocument>,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  /**
   * Bootstrap/recuperação de admin. Se ADMIN_SEED_EMAIL e ADMIN_SEED_PASSWORD
   * estiverem definidos, garante que esse admin exista com essa senha — cria
   * se não houver, ou redefine a senha se já houver. É o que evita ficar
   * trancado pra fora agora que /admin/criar exige autenticação.
   *
   * Rode uma vez e REMOVA as env vars depois: enquanto estiverem setadas, a
   * senha é reaplicada a cada boot.
   */
  async onModuleInit() {
    const email = this.configService.get<string>('ADMIN_SEED_EMAIL');
    const senha = this.configService.get<string>('ADMIN_SEED_PASSWORD');
    if (!email || !senha) return;

    if (senha.length < 6) {
      this.logger.warn('ADMIN_SEED_PASSWORD tem menos de 6 caracteres — seed ignorado.');
      return;
    }

    const senhaCriptografada = await bcrypt.hash(senha, 10);
    const existente = await this.adminModel.findOne({ email });
    if (existente) {
      existente.senha = senhaCriptografada;
      await existente.save();
      this.logger.log(`Seed: senha do admin ${email} redefinida.`);
    } else {
      await this.adminModel.create({ email, senha: senhaCriptografada });
      this.logger.log(`Seed: admin ${email} criado.`);
    }
  }

  async criar(email: string, senha: string) {
    const jaExiste = await this.adminModel.findOne({ email });
    if (jaExiste) {
      throw new ConflictException('Esse email já está cadastrado.');
    }

    const senhaCriptografada = await bcrypt.hash(senha, 10);
    await this.adminModel.create({ email, senha: senhaCriptografada });
    return { mensagem: 'Admin cadastrado com sucesso!' };
  }

  async login(email: string, senha: string) {
    const admin = await this.adminModel.findOne({ email });
    if (!admin) {
      throw new UnauthorizedException('Email ou senha incorretos.');
    }

    const senhaBate = await bcrypt.compare(senha, admin.senha);
    if (!senhaBate) {
      throw new UnauthorizedException('Email ou senha incorretos.');
    }

    const token = this.jwtService.sign({ email, role: 'admin' });
    return { token };
  }

  async listar() {
    return this.adminModel.find().select('-senha');
  }

  async editarSenha(email: string, senhaAtual: string, novaSenha: string) {
    const admin = await this.adminModel.findOne({ email });
    if (!admin) throw new NotFoundException('Admin não encontrado.');

    const senhaBate = await bcrypt.compare(senhaAtual, admin.senha);
    if (!senhaBate) throw new UnauthorizedException('Senha atual incorreta.');

    if (novaSenha.length < 6) {
      throw new BadRequestException('A nova senha deve ter pelo menos 6 caracteres.');
    }

    admin.senha = await bcrypt.hash(novaSenha, 10);
    await admin.save();
    return { mensagem: 'Senha atualizada com sucesso!' };
  }
}
