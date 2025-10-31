import { Test, TestingModule } from '@nestjs/testing';
import { ExamplePipeController } from './example-pipe.controller';

describe('ExamplePipeController', () => {
  let controller: ExamplePipeController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ExamplePipeController],
    }).compile();

    controller = module.get<ExamplePipeController>(ExamplePipeController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
