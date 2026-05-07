import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();

    // ✅ Check if this is an HTTP request or GraphQL request
    if (request && request.method && request.url) {
      const { method, url } = request;
      console.log(`${method} ${url}`);
    } else {
      console.log('GraphQL request');
    }

    return next.handle().pipe(
      tap(() => {
        console.log('Request completed');
      }),
    );
  }
}