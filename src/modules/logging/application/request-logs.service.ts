import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  RequestLog,
  RequestLogDocument,
} from '../infrastructure/mongoose/schemas/request-log.schema';

type RequestLogInput = {
  requestId: string;
  method: string;
  path: string;
  statusCode: number;
  durationMs: number;
  ip: string;
  userAgent: string;
  userId?: string;
  errorName?: string;
  message?: string;
  stack?: string;
};

@Injectable()
export class RequestLogsService {
  constructor(
    @InjectModel(RequestLog.name)
    private readonly requestLogModel: Model<RequestLogDocument>,
  ) {}

  async create(input: RequestLogInput): Promise<void> {
    await this.requestLogModel.create(input);
  }
}
