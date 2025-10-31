import { MiddlewareConsumer, Module } from '@nestjs/common';
import { MiddlewareExampleController } from './middleware-example.controller';
import { MiddlewareExampleService } from './middleware-example.service';
import { JwtModule } from '@nestjs/jwt';
import { SimpleAuthMiddleware } from './middleware/simple.middleware';

@Module({
  imports: [],
  controllers: [MiddlewareExampleController],
  providers: [MiddlewareExampleService]
})
export class MiddlewareExampleModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(SimpleAuthMiddleware)
      .forRoutes('middleware-example/protected'); // ← Solo esta ruta
  }
}
