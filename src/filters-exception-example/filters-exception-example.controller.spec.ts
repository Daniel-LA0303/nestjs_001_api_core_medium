import { Test, TestingModule } from '@nestjs/testing';
import { FiltersExceptionExampleController } from './filters-exception-example.controller';

describe('FiltersExceptionExampleController', () => {
  let controller: FiltersExceptionExampleController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FiltersExceptionExampleController],
    }).compile();

    controller = module.get<FiltersExceptionExampleController>(FiltersExceptionExampleController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
