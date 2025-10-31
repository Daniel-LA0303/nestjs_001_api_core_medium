import { Controller, Get, UseGuards } from '@nestjs/common';
import { AuthGuard } from './guards/auth.guard';

@Controller('guards-example')
//@UseGuards(AuthGuard)
export class GuardsExampleController {

    @Get('/test')
    @UseGuards(AuthGuard)
    async testAuthGuard(): Promise<string> {

        return 'Esto es una pruba para probar auth guard'
    }

    @Get('/test2')
    async testAuthGuard2(): Promise<string> {

        return 'Esto es una pruba para probar auth guard purbea 2'
    }

}
