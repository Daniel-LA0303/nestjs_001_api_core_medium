import { Test, TestingModule } from '@nestjs/testing';
import { InterceptorExampleService } from './interceptor-example.service';

describe('InterceptorExampleService', () => {
  let service: InterceptorExampleService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [InterceptorExampleService],
    }).compile();

    service = module.get<InterceptorExampleService>(InterceptorExampleService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
