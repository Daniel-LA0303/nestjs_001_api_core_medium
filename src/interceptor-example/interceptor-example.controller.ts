import { Controller, Get, UseInterceptors } from '@nestjs/common';
import { InterceptorExampleService } from './interceptor-example.service';
import { User } from './interfaces/user.interface';
import { CustomInterceptor } from './interceptors/custom.interceptor';

@Controller('interceptor-example')
export class InterceptorExampleController {

    constructor(private readonly appService: InterceptorExampleService) { }

    @Get()
    @UseInterceptors(CustomInterceptor)
    getUsers(): User[] {
        return this.appService.getUsers();
    }

}
