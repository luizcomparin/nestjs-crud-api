import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import {
  RequestLog,
  RequestLogSchema,
} from './infrastructure/mongoose/schemas/request-log.schema';
import { RequestLogsService } from './application/request-logs.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: RequestLog.name,
        schema: RequestLogSchema,
      },
    ]),
  ],
  providers: [RequestLogsService],
  exports: [RequestLogsService],
})
export class LoggingModule {}
