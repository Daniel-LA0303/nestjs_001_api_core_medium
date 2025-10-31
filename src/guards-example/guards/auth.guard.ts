import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { Observable } from "rxjs";


@Injectable()
export class AuthGuard implements CanActivate{

    canActivate(context: ExecutionContext

    ): boolean | Promise<boolean> | Observable<boolean> {
    
        // toma el request
        const request = context.switchToHttp().getRequest();

        // extrae el campo apiKey de los headers
        const apiKey = request.headers;

        // si el apikey coincide con el valor entonces le damos acceso al endpoint solicitado
        if(apiKey && apiKey.api_key === 'MY_API_KEY'){
            return true;
        }

        return false;
    }
}