import { Injectable } from '@nestjs/common';
import { User } from './interfaces/user.interface';

@Injectable()
export class InterceptorExampleService {

    getUsers(): User[] {
    return [
        {
        id: 1,
        first_name: 'John',
        last_name: 'Doe',
        email: 'John@gmail.com',
        },
        {
        id: 2,
        first_name: 'Bod',
        last_name: 'Madley',
        email: 'todd@gmail.com',
        },
    ];
    }

}
