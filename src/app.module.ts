import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ExamplePipeModule } from './example-pipe/example-pipe.module';
import { GuardsExampleModule } from './guards-example/guards-example.module';
import { InterceptorExampleModule } from './interceptor-example/interceptor-example.module';
import { MiddlewareExampleModule } from './middleware-example/middleware-example.module';
import { FiltersExceptionExampleModule } from './filters-exception-example/filters-exception-example.module';
import { CustomDecoratorExampleModule } from './custom-decorator-example/custom-decorator-example.module';

@Module({
  imports: [ExamplePipeModule, GuardsExampleModule, InterceptorExampleModule, MiddlewareExampleModule, FiltersExceptionExampleModule, CustomDecoratorExampleModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
