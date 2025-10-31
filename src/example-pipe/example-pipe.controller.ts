import { Body, Controller, Get, HttpStatus, Param, ParseFloatPipe, ParseIntPipe, Post, UsePipes } from '@nestjs/common';
import { CreateUserDto } from './dtos/create.user.dto';
import { UppercasePipe } from './pipes/uppercase.pipe';

@Controller('example-pipe')
export class ExamplePipeController {


    @Get('/example1/:id')
    async parseIntPipeExample(@Param('id', ParseIntPipe) id: number): Promise<string>{

        console.log("id validado por pipe -> ",  id);
        
        return "probando parse int pipe " + id;
    }

    @Get('/example2/:id')
    async parseIntPipeExample2(@Param('id', new ParseIntPipe({ errorHttpStatusCode: HttpStatus.NOT_ACCEPTABLE})) id: number): Promise<string>{

        console.log("id validado por pipe -> ",  id);
        
        return "probando parse int pipe " + id;
    }

    @Post('/example3')
    async parseFloatPipeExample(@Body('numberF', ParseFloatPipe) numberF: number): Promise<string>{

        console.log("validando float -> ",  numberF);
        return "Validacion de numero flotante " + numberF;
    }


    @Post('/new-user')
    async validationDtoPipe(@Body() createUseDto: CreateUserDto): Promise<CreateUserDto>{

        console.log("dto validado por libreria -> ",  createUseDto);
        return createUseDto;
    }

    @Post('/pipe-personalizado')
    async pipePersonalizado(@Body('name', UppercasePipe) name: string): Promise<string>{

        console.log("validando string con un pipe personalizado -> ",  name);
        return name;
    }

    @Post('/pipe-personalizado2')
    @UsePipes(UppercasePipe)
    async pipePersonalizado2(@Body('name') name: string): Promise<string>{

        console.log("validando string con un pipe personalizado -> ",  name);
        return name;
    }



}
