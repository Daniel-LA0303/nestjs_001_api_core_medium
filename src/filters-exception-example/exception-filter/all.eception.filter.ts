import { ArgumentsHost, Catch, ExceptionFilter, HttpStatus } from "@nestjs/common";
import { Response } from "express";


@Catch()
export class AllExceptionFilter implements ExceptionFilter{

    async catch(exception: any, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const res = ctx.getResponse<Response>();

        if(exception?.response){
            const status = exception.response.status || exception.response?.statusCode || HttpStatus.INTERNAL_SERVER_ERROR;

            return res.json({
                statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
                message: exception.response ?? exception.response?.message ?? "Internal server error",
            }).status(status);
            
        }
        return res.json({
            statusCode: HttpStatus.BAD_REQUEST,
            message: exception.message ?? "Internal server error",
        }).status(HttpStatus.BAD_REQUEST);
    }

}