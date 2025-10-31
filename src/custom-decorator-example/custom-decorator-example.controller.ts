import { Controller, Get } from '@nestjs/common';
import { Hello } from './decorators/hello.decorator';
import { CustomDecoratorExampleService } from './custom-decorator-example.service';

@Controller('custom-decorator-example')
export class CustomDecoratorExampleController {

    constructor(
        private readonly customDecoratorExampleService: CustomDecoratorExampleService
    ){}

    @Get()
    getHello(@Hello() hello): string{

        this.customDecoratorExampleService.performTask();

        return hello;
    }

}
