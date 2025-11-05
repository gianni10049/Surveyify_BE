import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { Logs, LogSchema } from "./logs.schema";
import { GraphqlInterceptor } from "./logs.interceptor";

@Module({
  controllers: [],
  providers: [GraphqlInterceptor],
  imports: [
    MongooseModule.forFeature([{ name: Logs.name, schema: LogSchema }]),
  ],
  exports: [
    MongooseModule.forFeature([{ name: Logs.name, schema: LogSchema }]),
  ]
})
export class LogsModule {}
