import {
  HttpException,
  HttpStatus,
  Injectable,
  NestMiddleware,
} from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';

@Injectable()
export class ExampleMiddleware implements NestMiddleware {
  // use(req: any, res: any, next: () => void) {
  //   console.log('Am running my fisrt middle ware example middleware');

  //   next();
  // }

  //create a middle ware that will log the request header
  use(req: Request, res: Response, next: NextFunction) {
    console.log(req.headers.authorization);
    const { authorization } = req.headers;
    if (!authorization) {
      throw new HttpException(
        'Authorization header is missing',
        HttpStatus.FORBIDDEN,
      );
    }
    if (authorization !== process.env.AUTH_SECRET) {
      throw new HttpException(
        'Authorization header is invalid',
        HttpStatus.FORBIDDEN,
      );
    }

    next();
  }
}
