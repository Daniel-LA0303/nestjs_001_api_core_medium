import { Test, TestingModule } from '@nestjs/testing';
import { CustomDecoratorExampleService } from './custom-decorator-example.service';

describe('CustomDecoratorExampleService', () => {
  let service: CustomDecoratorExampleService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CustomDecoratorExampleService],
    }).compile();

    service = module.get<CustomDecoratorExampleService>(CustomDecoratorExampleService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
