import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from "@nestjs/common";


@Injectable()
export class UppercasePipe implements PipeTransform{

    transform(value: any) {
        
        if(typeof value !== 'string'){
            throw new BadRequestException('El valor debe ser un strig')
        }
        return value.toUpperCase();
    }

}