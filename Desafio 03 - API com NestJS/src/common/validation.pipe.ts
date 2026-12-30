import { BadRequestException, ValidationError, ValidationPipe } from '@nestjs/common';

function toMessages(errors: ValidationError[]): string[] {
  return errors.flatMap((error) =>
    Object.entries(error.constraints ?? {}).map(([rule, message]) =>
      rule === 'whitelistValidation' ? `O campo ${error.property} não é aceito` : message,
    ),
  );
}

export function createValidationPipe(): ValidationPipe {
  return new ValidationPipe({
    transform: true,
    whitelist: true,
    forbidNonWhitelisted: true,
    stopAtFirstError: true,
    exceptionFactory: (errors) => new BadRequestException(toMessages(errors)),
  });
}
