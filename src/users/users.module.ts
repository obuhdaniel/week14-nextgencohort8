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
import { PasswordRateLimitMiddleware } from './middleware/password-rate-limit/password-rate-limit.middleware.js';
import { PasswordRateLimitModule } from '../password-rate-limit/password-rate-limit.module.js';

@Module({
  imports: [PasswordRateLimitModule],
  controllers: [UsersController],
  providers: [UsersService, PasswordRateLimitMiddleware],
})
export class UsersModule implements NestModule {
  configure(consum: MiddlewareConsumer) {
    consum
    
      .apply(AnotherMiddleware)
      .forRoutes('users')

      //apply the middleware to the change password endpoint only
      .apply(PasswordRateLimitMiddleware)
      .forRoutes({
        path: 'users/change-password',
        method: RequestMethod.POST
      })
  }
}
