import { Test, TestingModule } from '@nestjs/testing';
import { MiddlewareExampleController } from './middleware-example.controller';

describe('MiddlewareExampleController', () => {
  let controller: MiddlewareExampleController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MiddlewareExampleController],
    }).compile();

    controller = module.get<MiddlewareExampleController>(MiddlewareExampleController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
