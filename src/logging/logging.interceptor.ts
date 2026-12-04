import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap, map } from 'rxjs/operators';

// tap vs map
// tap - is a function that takes a function and returns a function
// map - is a function that takes a function and returns a function that returns an observable

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    console.log('LoggingInterceptor before...');
    const now = Date.now();
    console.log('Request started...');

    const request = context.switchToHttp().getRequest();
    const method = request.method;
    const url = request.url;
    console.log(`Method: ${method}, URL: ${url}`);

    return next.handle().pipe(
      tap(() => {
        console.log('After request...');
        console.log(`Response time: ${Date.now() - now}ms`);
      }),
    );
  }
}
