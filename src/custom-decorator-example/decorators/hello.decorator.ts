import { createParamDecorator } from "@nestjs/common";


export const Hello = createParamDecorator(
    () => "Hello, here is a custom decorator"
)