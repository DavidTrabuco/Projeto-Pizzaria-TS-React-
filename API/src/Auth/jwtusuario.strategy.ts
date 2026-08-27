import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { Injectable, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";

/**
 * Guard de usuário comum. Aceita apenas tokens com role 'usuario'.
 */
@Injectable()
export class JwtUsuarioStrategy extends PassportStrategy(Strategy, 'jwtUsuario') {
    constructor(configService: ConfigService) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: configService.getOrThrow<string>('JWT_SECRET'),
        });
    }

    async validate(payload: any) {
        if (payload?.role !== 'usuario') {
            throw new UnauthorizedException('Acesso restrito a usuários autenticados.');
        }
        return { email: payload.email, nome: payload.nome, role: 'usuario' };
    }
}
