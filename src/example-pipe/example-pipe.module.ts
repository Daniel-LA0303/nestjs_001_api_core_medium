import { Module } from '@nestjs/common';
import { ExamplePipeController } from './example-pipe.controller';

@Module({
  controllers: [ExamplePipeController]
})
export class ExamplePipeModule {}
