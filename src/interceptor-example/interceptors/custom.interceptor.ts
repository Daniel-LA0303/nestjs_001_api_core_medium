import { CallHandler, ExecutionContext, NestInterceptor } from "@nestjs/common";
import { first, map, Observable } from "rxjs";
import { User } from "../interfaces/user.interface";

export class CustomInterceptor implements NestInterceptor{

    intercept(context: ExecutionContext, next: CallHandler<any>)
    : Observable<any> | Promise<Observable<any>> {
    
        console.log('Antes del interceptor');
        // iteramos y volvemos a mapear la info quitando dos campos en la respuesta
        // tambien cambia o mapea el nuevo nombre de los campos
        return next.handle().pipe(
            map((data) => 
                data.map((item: User) => {

                    console.log('Despues del interceptor');

                    const res = {
                        ...item,
                        firstName: item.first_name,
                        lastName: item.last_name,
                    };

                    delete res.first_name, delete res.last_name;
                    return res;
                })
            )
        )   
    }
}