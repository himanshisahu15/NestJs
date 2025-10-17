import { Injectable, ExecutionContext } from '@nestjs/common';
import { ThrottlerGuard, ThrottlerLimitDetail, ThrottlerException } from '@nestjs/throttler';

@Injectable()
export class CustomThrottlerGuard extends ThrottlerGuard {
  // Override the default exception to show a custom message
  protected async throwThrottlingException(
    context: ExecutionContext,
    info: ThrottlerLimitDetail,
  ): Promise<void> {
    throw new ThrottlerException(
      `Too many login attempts. Try again after ${info.ttl} seconds.`,
    );
  }
}
