import { Body, Controller, Get, Post, Req } from '@nestjs/common';
import { MiddlewareExampleService } from './middleware-example.service';

@Controller('middleware-example')
export class MiddlewareExampleController {

    @Get('public')
    getPublic() {
        return 'Esta ruta es pública';
    }

    //  Ruta protegida
    @Get('protected')
    getProtected(@Req() req: Request) {
        return `✅ Hola ${req['user'].name}, acceso permitido`;
    }

}
