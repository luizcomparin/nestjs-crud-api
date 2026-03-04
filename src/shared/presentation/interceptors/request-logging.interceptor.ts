import {
  CallHandler,
  ExecutionContext,
  Injectable,
  Logger,
  NestInterceptor,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { Observable, finalize, tap } from 'rxjs';
import { randomUUID } from 'crypto';
import { RequestLogsService } from '../../../modules/logging/application/request-logs.service';
import { AuthenticatedRequestUser } from '../../types/authenticated-request-user.type';

type RequestWithContext = Request & {
  user?: AuthenticatedRequestUser;
  requestId?: string;
};

@Injectable()
export class RequestLoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger(RequestLoggingInterceptor.name);

  constructor(private readonly requestLogsService: RequestLogsService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    if (context.getType() !== 'http') {
      return next.handle();
    }

    const http = context.switchToHttp();
    const request = http.getRequest<RequestWithContext>();
    const response = http.getResponse<Response>();
    const startedAt = Date.now();
    const requestId = randomUUID();
    let capturedError: unknown;

    request.requestId = requestId;
    response.setHeader('x-request-id', requestId);

    return next.handle().pipe(
      tap({
        error: (error: unknown) => {
          capturedError = error;
        },
      }),
      finalize(() => {
        const statusCode = this.getStatusCode(response.statusCode, capturedError);
        const durationMs = Date.now() - startedAt;
        const method = request.method;
        const path = request.originalUrl ?? request.url;
        const ip = request.ip ?? '';
        const userAgent = request.get('user-agent') ?? '';
        const userId = request.user?.sub;

        const baseLog = {
          requestId,
          method,
          path,
          statusCode,
          durationMs,
          ip,
          userAgent,
          userId,
        };

        if (capturedError instanceof Error) {
          this.logger.error(
            `${method} ${path} ${statusCode} ${durationMs}ms reqId=${requestId} userId=${userId ?? '-'}`,
            capturedError.stack,
          );
        } else {
          this.logger.log(
            `${method} ${path} ${statusCode} ${durationMs}ms reqId=${requestId} userId=${userId ?? '-'}`,
          );
        }

        this.requestLogsService
          .create({
            ...baseLog,
            ...(capturedError instanceof Error
              ? {
                  errorName: capturedError.name,
                  message: capturedError.message,
                  stack: capturedError.stack,
                }
              : {}),
          })
          .catch((error: unknown) => {
            this.logger.error(
              'Failed to persist request log in MongoDB',
              error instanceof Error ? error.stack : undefined,
            );
          });
      }),
    );
  }

  private getStatusCode(currentStatus: number, error?: unknown): number {
    if (error instanceof HttpException) {
      return error.getStatus();
    }

    if (error) {
      return HttpStatus.INTERNAL_SERVER_ERROR;
    }

    return currentStatus;
  }
}
