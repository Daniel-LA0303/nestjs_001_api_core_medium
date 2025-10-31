import { Module } from '@nestjs/common';
import { InterceptorExampleController } from './interceptor-example.controller';
import { InterceptorExampleService } from './interceptor-example.service';

@Module({
  controllers: [InterceptorExampleController],
  providers: [InterceptorExampleService]
})
export class InterceptorExampleModule {}
