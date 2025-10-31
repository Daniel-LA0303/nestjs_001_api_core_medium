
// simple.middleware.ts
import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class SimpleAuthMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    console.log('🔍 MIDDLEWARE EJECUTÁNDOSE');
    
    const authHeader = req.headers.authorization;
    
    // Extraer el token sin importar si viene con Bearer o no
    let token = authHeader;
    
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.substring(7); // Quita "Bearer "
    }
    
    console.log('Token extraído:', token);
    
    if (token === 'mi-token-secreto') {
      console.log('Token válido');
      req['user'] = { id: 1, name: 'Usuario Demo' };
      return next();
    }
    
    console.log('Token inválido');
    return res.status(401).json({ 
      message: 'Token requerido',
      debug: {
        received: authHeader,
        token_extraido: token,
        expected: 'mi-token-secreto'
      }
    });
  }
}