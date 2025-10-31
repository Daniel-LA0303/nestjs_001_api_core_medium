import { Test, TestingModule } from '@nestjs/testing';
import { GuardsExampleController } from './guards-example.controller';

describe('GuardsExampleController', () => {
  let controller: GuardsExampleController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GuardsExampleController],
    }).compile();

    controller = module.get<GuardsExampleController>(GuardsExampleController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
