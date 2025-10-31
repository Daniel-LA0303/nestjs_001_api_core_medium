import { Module } from '@nestjs/common';
import { CustomDecoratorExampleController } from './custom-decorator-example.controller';
import { CustomDecoratorExampleService } from './custom-decorator-example.service';

@Module({
  controllers: [CustomDecoratorExampleController],
  providers: [CustomDecoratorExampleService]
})
export class CustomDecoratorExampleModule {}
