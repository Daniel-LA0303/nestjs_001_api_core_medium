import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { AuthGuard } from './guards-example/guards/auth.guard';
import { AllExceptionFilter } from './filters-exception-example/exception-filter/all.eception.filter';

async function bootstrap() {

  const app = await NestFactory.create(AppModule);

  // activar validacion de la depedencia 
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true
  }))

  // si activamos el guard desde main, se aplicara a todos los controllers
  //app.useGlobalGuards(new AuthGuard());

  // si activamos el filter desde main, se aplicara a todos los controllers
  //app.useGlobalFilters(new AllExceptionFilter());

  await app.listen(process.env.PORT ?? 3000);

}
bootstrap();
