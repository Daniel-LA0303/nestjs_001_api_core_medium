import { Test, TestingModule } from '@nestjs/testing';
import { CustomDecoratorExampleController } from './custom-decorator-example.controller';

describe('CustomDecoratorExampleController', () => {
  let controller: CustomDecoratorExampleController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CustomDecoratorExampleController],
    }).compile();

    controller = module.get<CustomDecoratorExampleController>(CustomDecoratorExampleController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
