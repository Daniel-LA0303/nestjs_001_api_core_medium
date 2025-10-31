import { Module } from '@nestjs/common';
import { FiltersExceptionExampleController } from './filters-exception-example.controller';
import { APP_FILTER } from '@nestjs/core';
import { AllExceptionFilter } from './exception-filter/all.eception.filter';

@Module({
  controllers: [FiltersExceptionExampleController],
  providers: [
    /*{
      provide: APP_FILTER,
      useClass: AllExceptionFilter,
    },*/
  ],
})
export class FiltersExceptionExampleModule {}
