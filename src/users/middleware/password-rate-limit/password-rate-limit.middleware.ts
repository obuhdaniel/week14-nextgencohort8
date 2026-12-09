import {
  Injectable,
  NestMiddleware,
} from '@nestjs/common';

import {
  Request,
  Response,
  NextFunction,
} from 'express';
import { PasswordRateLimitService } from '../../../password-rate-limit/password-rate-limit.service.js';



@Injectable()
export class PasswordRateLimitMiddleware
  implements NestMiddleware
{
  constructor(
    private readonly rateLimitService: PasswordRateLimitService,
  ) {}

  use(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    const email = req.body?.email;

    // Let DTO validation handle missing or invalid emails.
    if (typeof email !== 'string' || !email.trim()) {
      return next();
    }

    const allowed =
      this.rateLimitService.canChangePassword(email);

    if (!allowed) {
      const remainingTime =
        this.rateLimitService.getRemainingTime(email);

      const remainingHours = Math.ceil(
        remainingTime / (60 * 60 * 1000),
      );

      return res.status(429).json({
        statusCode: 429,
        message:
          `Password change limit reached. Try again in approximately ${remainingHours} hour(s).`,
      });
    }

    next();
  }
}