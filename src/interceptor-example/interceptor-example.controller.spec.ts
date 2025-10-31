import { Test, TestingModule } from '@nestjs/testing';
import { InterceptorExampleController } from './interceptor-example.controller';

describe('InterceptorExampleController', () => {
  let controller: InterceptorExampleController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [InterceptorExampleController],
    }).compile();

    controller = module.get<InterceptorExampleController>(InterceptorExampleController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
