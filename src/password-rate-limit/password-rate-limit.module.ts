import { Module } from '@nestjs/common';
import { PasswordRateLimitService } from './password-rate-limit.service.js';

@Module({
  providers: [PasswordRateLimitService],
  exports: [PasswordRateLimitService]
})
export class PasswordRateLimitModule {}
