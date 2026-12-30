import { INestApplication, VERSION_NEUTRAL, VersioningType } from '@nestjs/common';
import { createValidationPipe } from './common/validation.pipe.js';

export function configureApp(app: INestApplication): void {
  // Cada rota responde com e sem o prefixo de versão: /users e /v1/users
  app.enableVersioning({ type: VersioningType.URI, defaultVersion: [VERSION_NEUTRAL, '1'] });
  app.useGlobalPipes(createValidationPipe());
}
