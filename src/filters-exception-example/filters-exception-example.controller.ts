import { BadRequestException, Controller, Get, NotFoundException, UseFilters } from '@nestjs/common';
import { AllExceptionFilter } from './exception-filter/all.eception.filter';

@Controller('filters-exception-example')
export class FiltersExceptionExampleController {

    @Get('not-found')
    @UseFilters(AllExceptionFilter)
    throwNotFound() {
        throw new NotFoundException('Usuario no encontrado');
    }

    // 2. Excepción con BadRequest
    @Get('bad-request')
    throwBadRequest() {
        throw new BadRequestException('Datos inválidos');
    }

    // 3. Error genérico (no HTTP)
    @Get('generic-error')
    throwGenericError() {
        throw new Error('Este es un error genérico');
    }

}
