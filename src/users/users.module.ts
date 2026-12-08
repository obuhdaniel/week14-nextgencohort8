import {
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod,
} from '@nestjs/common';
import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';
import { ExampleMiddleware } from './middleware/example/example.middleware.js';
import { AnotherMiddleware } from './middleware/another/another.middleware.js';

@Module({
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule implements NestModule {
  configure(consum: MiddlewareConsumer) {
    consum
      .apply(ExampleMiddleware)
      .forRoutes(
        {
          path: 'users/all',
          method: RequestMethod.GET,
        },
        {
          path: 'users/create',
          method: RequestMethod.POST,
        },
        {
          path: 'users/query',
          method: RequestMethod.GET,
        },
      )
      .apply(AnotherMiddleware)
      .forRoutes('users');
  }
}
