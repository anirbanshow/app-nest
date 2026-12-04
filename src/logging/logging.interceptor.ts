import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap, map } from 'rxjs/operators';

// tap vs map
// tap - is a function that takes a function and returns a function, side effect, never changes the data
// map - is a function that takes a function and returns a function that returns an observable, changes the data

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

// *** interceptor vs middleware ***
// interceptor - is a function that takes a function and returns a function, side effect, never changes the data
// execute late stage of a request lifecycle
// example: logging, authentication, authorization, error handling

// middleware - is a function that takes a function and returns a function that returns an observable, changes the data
// exceute earlry stage of a request lifecycle
// example: validation, authentication, authorization, error handling

// Complete request lifecycle:
// 1. Client sends a request to the server
// 2. request will go to the middleware
// 3. then it will go the guards
// 4. then it will go the interceptors
// 5. then it will go the pipes
// 6. then it will go the controller
// 7. then it will go the service
// 8. then it will go the interceptor
// 9. then it will go the response
// 10. then it will go the client as a response