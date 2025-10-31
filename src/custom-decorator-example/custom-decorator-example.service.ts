import { Injectable } from '@nestjs/common';
import { LogExecutionTime } from './decorators/log.decorator';

@Injectable()
export class CustomDecoratorExampleService {

    @LogExecutionTime()
    async performTask(): Promise<void> {
        // Simulate a delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        console.log('Task completed!');
    }

}
