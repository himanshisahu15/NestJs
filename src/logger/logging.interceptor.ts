import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable, tap } from 'rxjs';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const request = context.switchToHttp().getRequest();
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const { method, url, user } = request;
    const userId = user?.id ?? 'Guest'; // safe access, defaults to 'Guest'

    const now = Date.now();
    console.log(`➡️ ${method} ${url} [User: ${userId}]`);

    return next
      .handle()
      .pipe(tap(() => console.log(`⬅️ ${method} ${url} completed in ${Date.now() - now}ms`)));
  }
}

//interceptors are like middleware they can transform and lo incoming outgoing data
//executioncontext-give access to current request,handler
//CallHandler-Allows control over the request stream (before & after controller execution).
