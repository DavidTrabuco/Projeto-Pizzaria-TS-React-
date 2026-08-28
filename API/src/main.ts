import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Origens liberadas via CORS_ORIGIN (lista separada por vírgula).
  // origin:'*' + credentials:true é inválido pela spec e abre superfície de
  // ataque; aqui usamos allowlist explícita.
  const origensEnv = process.env.CORS_ORIGIN;
  const origensPadrao = [
    'https://pizzaria-trabuco.vercel.app',
    'http://localhost:5173',
    'http://localhost:4173',
  ];
  const origensPermitidas = origensEnv
    ? origensEnv.split(',').map((o) => o.trim()).filter(Boolean)
    : origensPadrao;

  app.enableCors({
    origin: origensPermitidas,
    credentials: true,
    methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  // whitelist remove campos não declarados no DTO (ex.: "pagamento" que o
  // checkout manda mas o CreatePedidoDto não usa). Sem forbidNonWhitelisted
  // de propósito: rejeitar a requisição inteira quebraria esse fluxo real.
  app.useGlobalPipes(new ValidationPipe({ transform: true, whitelist: true }));

  const config = new DocumentBuilder()
    .setTitle('Pizza House API')
    .setDescription('API de gerenciamento da pizzaria')
    .addBearerAuth()
    .setVersion('1.0')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/swagger', app, documentFactory);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
