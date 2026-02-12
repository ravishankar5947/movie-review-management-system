import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from "@nestjs/common";
import { Observable } from "rxjs";
import { tap, map } from "rxjs/operators";

@Injectable()
export class AppInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const method = request.method;
    const url = request.url;
    const now = Date.now();

    console.log(`[${method}] ${url} - Request started`);

    return next.handle().pipe(
      tap(() => {
        console.log(`[${method}] ${url} - Completed in ${Date.now() - now}ms`);
      }),
      map((data) => {
        let message = "Request processed successfully";

        if (method === "POST") message = "Resource created successfully";
        else if (method === "PUT" || method === "PATCH")
          message = "Resource updated successfully";
        else if (method === "DELETE") message = "Resource deleted successfully";

        return {
          success: true,
          message,
          data,
          timestamp: new Date().toISOString(),
        };
      }),
    );
  }
}
