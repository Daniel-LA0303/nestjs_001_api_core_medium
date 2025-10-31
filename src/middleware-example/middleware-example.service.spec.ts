import { Test, TestingModule } from '@nestjs/testing';
import { MiddlewareExampleService } from './middleware-example.service';

describe('MiddlewareExampleService', () => {
  let service: MiddlewareExampleService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MiddlewareExampleService],
    }).compile();

    service = module.get<MiddlewareExampleService>(MiddlewareExampleService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
