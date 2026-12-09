import { Injectable } from '@nestjs/common';

@Injectable()
export class PasswordRateLimitService {
  private readonly MAX_CHANGES = 3;
  private readonly WINDOW_MS = 4 * 60 * 60 * 1000;

  private readonly passwordChanges = new Map<
    string,
    {
      count: number;
      blockedUntil: number | null;
    }
  >();

  canChangePassword(email: string): boolean {
    const userEmail = email.toLowerCase();

    const record = this.passwordChanges.get(userEmail);

    if (!record) {
      return true;
    }

    // Check whether the restriction has expired.
    if (record.blockedUntil !== null) {
      if (Date.now() < record.blockedUntil) {
        return false;
      }

      // Allow the user to start a fresh period.
      this.passwordChanges.delete(userEmail);
      return true;
    }

    return record.count < this.MAX_CHANGES;
  }

  recordSuccessfulChange(email: string): void {
    const userEmail = email.toLowerCase();

    const record = this.passwordChanges.get(userEmail) || {
      count: 0,
      blockedUntil: null,
    };

    record.count++;

    // Block the user after their third successful change.
    if (record.count >= this.MAX_CHANGES) {
      record.blockedUntil = Date.now() + this.WINDOW_MS;
    }

    this.passwordChanges.set(userEmail, record);
  }

  getRemainingTime(email: string): number {
    const record = this.passwordChanges.get(email.toLowerCase());

    if (!record || record.blockedUntil === null) {
      return 0;
    }

    return Math.max(0, record.blockedUntil - Date.now());
  }
}