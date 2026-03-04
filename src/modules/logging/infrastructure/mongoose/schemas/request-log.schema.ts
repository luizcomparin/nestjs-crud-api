import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type RequestLogDocument = HydratedDocument<RequestLog>;

@Schema({
  collection: 'request_logs',
  timestamps: true,
})
export class RequestLog {
  @Prop({ required: true })
  requestId!: string;

  @Prop({ required: true })
  method!: string;

  @Prop({ required: true })
  path!: string;

  @Prop({ required: true })
  statusCode!: number;

  @Prop({ required: true })
  durationMs!: number;

  @Prop({ required: true })
  ip!: string;

  @Prop({ required: true })
  userAgent!: string;

  @Prop()
  userId?: string;

  @Prop()
  errorName?: string;

  @Prop()
  message?: string;

  @Prop()
  stack?: string;
}

export const RequestLogSchema = SchemaFactory.createForClass(RequestLog);
