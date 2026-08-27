import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { Injectable, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";

/**
 * Guard de administrador.
 *
 * Admin e usuário comum são assinados com o MESMO JWT_SECRET, então sem
 * checar a claim `role` um token de usuário comum passava por rotas de
 * admin (escalonamento de privilégio). A checagem de role abaixo é o que
 * separa os dois.
 */
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwtAdmin') {
    constructor(configService: ConfigService) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: configService.getOrThrow<string>('JWT_SECRET'),
        });
    }

    async validate(payload: any) {
        if (payload?.role !== 'admin') {
            throw new UnauthorizedException('Acesso restrito a administradores.');
        }
        return { email: payload.email, role: 'admin' };
    }
}
